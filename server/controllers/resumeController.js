const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");
const { promisify } = require("util");
const { PDFParse } = require("pdf-parse");

const ai = require("../config/gemini");
const Resume = require("../models/Resume");

const execFileAsync = promisify(execFile);

// ==========================================
// GEMINI MODEL
// ==========================================

const GEMINI_MODEL = "gemini-flash-latest";

// ==========================================
// WINDOWS TOOLS
// ==========================================

const MAGICK_PATH = "magick";

const TESSERACT_PATH =
  "C:\\Program Files\\Tesseract-OCR\\tesseract.exe";

// ==========================================
// WAIT
// ==========================================

const wait = (ms) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

// ==========================================
// CLEAN GEMINI JSON
// ==========================================

const cleanGeminiJSON = (text) => {
  return text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();
};

// ==========================================
// GEMINI RETRY
// ==========================================

const generateWithRetry = async (
  contents,
  maxRetries = 3
) => {
  let lastError = null;

  for (
    let attempt = 0;
    attempt <= maxRetries;
    attempt++
  ) {
    try {
      console.log(
        `Gemini attempt ${
          attempt + 1
        }/${maxRetries + 1}`
      );

      const response =
        await ai.models.generateContent({
          model: GEMINI_MODEL,
          contents,
        });

      return response;
    } catch (error) {
      lastError = error;

      console.error(
        `Gemini attempt ${
          attempt + 1
        } failed:`,
        error.status,
        error.message
      );

      if (
        error.status !== 503 &&
        error.status !== 429
      ) {
        throw error;
      }

      if (
        attempt === maxRetries
      ) {
        break;
      }

      const delay = Math.min(
        2000 * Math.pow(2, attempt),
        10000
      );

      console.log(
        `Waiting ${
          delay / 1000
        } seconds...`
      );

      await wait(delay);
    }
  }

  throw lastError;
};

// ==========================================
// NORMALIZE OCR TEXT
// ==========================================

const normalizeOCRText = (text) => {
  if (!text) {
    return "";
  }

  let cleaned = text;

  // Remove excessive spaces
  cleaned = cleaned.replace(
    /[ \t]+/g,
    " "
  );

  // Remove excessive blank lines
  cleaned = cleaned.replace(
    /\n{3,}/g,
    "\n\n"
  );

  // Common OCR corrections
  const replacements = [
    [/\bReacts\b/gi, "React"],
    [/\bNode\.j\b/gi, "Node.js"],
    [/\bNodes\b/gi, "Node.js"],
    [/\bExpressjs\b/gi, "Express.js"],
    [/\bBzpressjs\b/gi, "Express.js"],
    [/\bJovaSeript\b/gi, "JavaScript"],
    [/\bJanSaipt\b/gi, "JavaScript"],
    [/\bTallwind\b/gi, "Tailwind"],
    [/\bTaitwind\b/gi, "Tailwind"],
    [/\bGitub\b/gi, "GitHub"],
    [/\bSocket\.10\b/gi, "Socket.IO"],
    [/\bMongoDB\b/gi, "MongoDB"],
    [/\bMySQL\b/gi, "MySQL"],
    [/\bJWT\b/gi, "JWT"],
    [/\bREST APIs\b/gi, "REST APIs"],
  ];

  replacements.forEach(
    ([pattern, replacement]) => {
      cleaned = cleaned.replace(
        pattern,
        replacement
      );
    }
  );

  return cleaned.trim();
};

// ==========================================
// CHECK TESSERACT
// ==========================================

const checkTesseract = async () => {
  try {
    const { stdout } =
      await execFileAsync(
        TESSERACT_PATH,
        ["--version"]
      );

    console.log(
      "Tesseract detected:"
    );

    console.log(
      stdout.split("\n")[0]
    );

    return true;
  } catch (error) {
    console.error(
      "Tesseract is not available:",
      error.message
    );

    return false;
  }
};

// ==========================================
// PDF → PNG USING IMAGEMAGICK
// ==========================================

const convertPDFToImages = async (
  pdfPath
) => {
  const outputDirectory =
    path.join(
      path.dirname(pdfPath),
      "resume-pages"
    );

  if (
    !fs.existsSync(
      outputDirectory
    )
  ) {
    fs.mkdirSync(
      outputDirectory,
      {
        recursive: true,
      }
    );
  }

  console.log(
    "Converting PDF pages to images..."
  );

  const outputPattern =
    path.join(
      outputDirectory,
      "page-%03d.png"
    );

  try {
    await execFileAsync(
      MAGICK_PATH,
      [
        "-density",
        "200",
        pdfPath,
        "-alpha",
        "remove",
        "-background",
        "white",
        "-colorspace",
        "Gray",
        "-resize",
        "1800x",
        outputPattern,
      ],
      {
        windowsHide: true,
        maxBuffer:
          1024 * 1024 * 10,
      }
    );
  } catch (error) {
    console.error(
      "ImageMagick conversion failed:"
    );

    console.error(
      error.stderr ||
        error.message
    );

    throw new Error(
      "Could not convert PDF pages to images. Make sure ImageMagick and Ghostscript are installed correctly."
    );
  }

  const files =
    fs
      .readdirSync(
        outputDirectory
      )
      .filter((file) =>
        /^page-\d+\.png$/i.test(
          file
        )
      )
      .sort();

  if (
    files.length === 0
  ) {
    throw new Error(
      "ImageMagick did not create any PDF page images."
    );
  }

  console.log(
    `Converted ${files.length} PDF page(s).`
  );

  return files.map(
    (file) =>
      path.join(
        outputDirectory,
        file
      )
  );
};

// ==========================================
// TESSERACT OCR
// ==========================================

const extractTextWithTesseract = async (
  imagePath
) => {
  console.log(
    `Running Tesseract OCR: ${path.basename(
      imagePath
    )}`
  );

  try {
    const { stdout } =
      await execFileAsync(
        TESSERACT_PATH,
        [
          imagePath,
          "stdout",
          "-l",
          "eng",
          "--psm",
          "6",
        ],
        {
          windowsHide: true,
          maxBuffer:
            1024 * 1024 * 10,
        }
      );

    return stdout || "";
  } catch (error) {
    console.error(
      "Tesseract OCR failed:",
      error.message
    );

    if (error.stdout) {
      console.error(
        error.stdout
      );
    }

    if (error.stderr) {
      console.error(
        error.stderr
      );
    }

    throw new Error(
      "Tesseract could not read the resume image."
    );
  }
};

// ==========================================
// SCANNED PDF OCR
// ==========================================

const extractScannedPDFText = async (
  pdfPath
) => {
  console.log(
    "PDF contains little/no text."
  );

  console.log(
    "Using ImageMagick + Tesseract OCR fallback..."
  );

  const tesseractAvailable =
    await checkTesseract();

  if (!tesseractAvailable) {
    throw new Error(
      "Tesseract OCR is not installed or is not available."
    );
  }

  const imagePaths =
    await convertPDFToImages(
      pdfPath
    );

  let completeText = "";

  try {
    for (
      let i = 0;
      i < imagePaths.length;
      i++
    ) {
      const imagePath =
        imagePaths[i];

      console.log(
        `OCR page ${
          i + 1
        }/${imagePaths.length}`
      );

      const pageText =
        await extractTextWithTesseract(
          imagePath
        );

      const cleanedPageText =
        normalizeOCRText(
          pageText
        );

      completeText +=
        `\n\n--- PAGE ${
          i + 1
        } ---\n\n`;

      completeText +=
        cleanedPageText;

      console.log(
        `Page ${
          i + 1
        } OCR characters: ${
          cleanedPageText.length
        }`
      );
    }
  } finally {
    // Delete generated PNG files
    for (
      const imagePath of imagePaths
    ) {
      try {
        if (
          fs.existsSync(
            imagePath
          )
        ) {
          fs.unlinkSync(
            imagePath
          );
        }
      } catch (error) {
        console.error(
          "Could not delete page image:",
          error.message
        );
      }
    }

    // Remove empty directory
    const outputDirectory =
      path.dirname(
        imagePaths[0]
      );

    try {
      if (
        fs.existsSync(
          outputDirectory
        ) &&
        fs.readdirSync(
          outputDirectory
        ).length === 0
      ) {
        fs.rmdirSync(
          outputDirectory
        );
      }
    } catch (error) {
      console.error(
        "Could not remove OCR directory:",
        error.message
      );
    }
  }

  return completeText.trim();
};

// ==========================================
// NORMAL PDF TEXT EXTRACTION
// ==========================================

const extractPDFText = async (
  pdfPath
) => {
  const fileBuffer =
    fs.readFileSync(
      pdfPath
    );

  console.log(
    "Trying normal PDF text extraction..."
  );

  const parser =
    new PDFParse({
      data: fileBuffer,
    });

  try {
    const pdfData =
      await parser.getText();

    const resumeText =
      (
        pdfData.text || ""
      ).trim();

    console.log(
      "Normal PDF text length:",
      resumeText.length
    );

    /*
      If enough text exists, this is a
      normal text-based PDF.
    */

    if (
      resumeText.length >= 100
    ) {
      console.log(
        "Normal PDF text extraction successful."
      );

      return resumeText;
    }

    console.log(
      "PDF has insufficient text."
    );

    return await extractScannedPDFText(
      pdfPath
    );
  } finally {
    if (
      typeof parser.destroy ===
      "function"
    ) {
      await parser.destroy();
    }
  }
};

// ==========================================
// IMAGE RESUME
// ==========================================

const extractImageResumeText = async (
  imagePath
) => {
  console.log(
    "Processing uploaded image..."
  );

  /*
    We can use ImageMagick to make the
    image easier for Tesseract to read.
  */

  const outputDirectory =
    path.join(
      path.dirname(imagePath),
      "resume-pages"
    );

  if (
    !fs.existsSync(
      outputDirectory
    )
  ) {
    fs.mkdirSync(
      outputDirectory,
      {
        recursive: true,
      }
    );
  }

  const outputImage =
    path.join(
      outputDirectory,
      "image-resume.png"
    );

  try {
    await execFileAsync(
      MAGICK_PATH,
      [
        imagePath,
        "-background",
        "white",
        "-alpha",
        "remove",
        "-colorspace",
        "Gray",
        "-resize",
        "1800x",
        outputImage,
      ],
      {
        windowsHide: true,
        maxBuffer:
          1024 * 1024 * 10,
      }
    );

    const text =
      await extractTextWithTesseract(
        outputImage
      );

    return normalizeOCRText(
      text
    );
  } finally {
    try {
      if (
        fs.existsSync(
          outputImage
        )
      ) {
        fs.unlinkSync(
          outputImage
        );
      }

      if (
        fs.existsSync(
          outputDirectory
        ) &&
        fs.readdirSync(
          outputDirectory
        ).length === 0
      ) {
        fs.rmdirSync(
          outputDirectory
        );
      }
    } catch (error) {
      console.error(
        "Temporary image cleanup error:",
        error.message
      );
    }
  }
};

// ==========================================
// ATS PROMPT
// ==========================================

const createATSPrompt = (
  resumeText
) => {
  return `
You are an expert ATS resume analyzer and technical recruiter.

You are analyzing a real resume for a software engineering candidate.

IMPORTANT:
The resume text below was extracted from the user's uploaded document.

Analyze the ACTUAL CONTENT.

Do not assume the resume is blank.

Do not mark a section as missing if information for that section exists.

OCR may contain small spelling mistakes. Understand obvious OCR mistakes from context.

For example:

"Reacts" may mean "React"
"Node.j" may mean "Node.js"
"Bzpressj" may mean "Express.js"
"JovaSeript" may mean "JavaScript"
"Gitub" may mean "GitHub"

Do not penalize the candidate heavily for obvious OCR spelling errors.

Do not invent information.

================ RESUME =================

${resumeText}

==========================================

Return ONLY valid JSON.

Use exactly:

{
  "atsScore": 0,
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}

==========================================
ATS SCORING
==========================================

Evaluate:

1. Contact information
2. Professional summary
3. Technical skills
4. Education
5. Work experience
6. Projects
7. Certifications
8. Technical keywords
9. Measurable achievements
10. ATS readability
11. Formatting
12. Relevance to software engineering

Score meaning:

90-100 = Excellent

80-89 = Very good

70-79 = Good

60-69 = Average

40-59 = Weak

0-39 = Very incomplete

==========================================
IMPORTANT SCORING RULES
==========================================

CONTACT INFORMATION:

If name, email, phone, location or professional links
are present, recognize them.

Do NOT say contact information is missing
when it exists.

TECHNICAL SKILLS:

If programming languages, frameworks,
databases, tools or CS concepts are present,
recognize them.

PROJECTS:

If projects are present, recognize them.

Evaluate:
- technology stack
- responsibilities
- technical implementation
- APIs
- databases
- authentication
- measurable results

EDUCATION:

If degree, university or college is present,
recognize it.

EXPERIENCE:

Leadership positions, internships,
professional experience and relevant activities
should be recognized when present.

CERTIFICATIONS:

Recognize certifications and achievements
when present.

ATS:

Evaluate whether the resume is readable,
structured and contains relevant keywords.

IMPORTANT:

Do NOT give a low score simply because OCR
introduced spelling mistakes.

Do NOT call the resume blank unless it is actually blank.

Do NOT claim projects are missing when projects exist.

Do NOT claim technical skills are missing when they exist.

Do NOT claim education is missing when it exists.

Do NOT claim contact information is missing when it exists.

Weaknesses must be based on actual content.

Suggestions must be specific and actionable.

Strengths must identify real positive aspects.

Return JSON only.

No Markdown.

No code fences.
`;
};

// ==========================================
// ANALYZE RESUME
// ==========================================

const analyzeResume = async (
  req,
  res
) => {
  let filePath = null;

  try {
    // ==========================================
    // CHECK FILE
    // ==========================================

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message:
          "Please upload a resume.",
      });
    }

    filePath =
      req.file.path;

    console.log(
      "=========================================="
    );

    console.log(
      "Resume uploaded:",
      req.file.originalname
    );

    console.log(
      "Resume type:",
      req.file.mimetype
    );

    let resumeText = "";

    // ==========================================
    // PDF
    // ==========================================

    if (
      req.file.mimetype ===
      "application/pdf"
    ) {
      resumeText =
        await extractPDFText(
          filePath
        );
    }

    // ==========================================
    // IMAGE
    // ==========================================

    else if (
      req.file.mimetype ===
        "image/jpeg" ||
      req.file.mimetype ===
        "image/jpg" ||
      req.file.mimetype ===
        "image/png"
    ) {
      resumeText =
        await extractImageResumeText(
          filePath
        );
    }

    // ==========================================
    // UNSUPPORTED
    // ==========================================

    else {
      return res.status(400).json({
        success: false,
        message:
          "Unsupported file type. Please upload PDF, JPG or PNG.",
      });
    }

    // ==========================================
    // VALIDATE TEXT
    // ==========================================

    if (
      !resumeText ||
      resumeText.trim().length <
        50
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Could not read enough text from this resume. Please upload a clearer PDF or image.",
      });
    }

    resumeText =
      normalizeOCRText(
        resumeText
      );

    console.log(
      "=========================================="
    );

    console.log(
      "Resume text extracted successfully."
    );

    console.log(
      "Resume text length:",
      resumeText.length
    );

    console.log(
      "Extracted resume preview:"
    );

    console.log(
      resumeText.substring(
        0,
        1500
      )
    );

    // ==========================================
    // LIMIT TEXT
    // ==========================================

    const MAX_RESUME_LENGTH =
      30000;

    if (
      resumeText.length >
      MAX_RESUME_LENGTH
    ) {
      resumeText =
        resumeText.substring(
          0,
          MAX_RESUME_LENGTH
        );

      console.log(
        "Resume text limited to 30,000 characters."
      );
    }

    // ==========================================
    // ATS
    // ==========================================

    console.log(
      "=========================================="
    );

    console.log(
      "Starting ATS analysis..."
    );

    const prompt =
      createATSPrompt(
        resumeText
      );

    const response =
      await generateWithRetry(
        prompt,
        3
      );

    let text =
      response.text || "";

    if (!text) {
      return res.status(500).json({
        success: false,
        message:
          "AI returned an empty ATS analysis.",
      });
    }

    console.log(
      "Gemini ATS response received."
    );

    // ==========================================
    // CLEAN
    // ==========================================

    text =
      cleanGeminiJSON(
        text
      );

    // ==========================================
    // PARSE
    // ==========================================

    let analysis;

    try {
      analysis =
        JSON.parse(text);
    } catch (error) {
      console.error(
        "Gemini returned invalid JSON:"
      );

      console.error(
        text
      );

      return res.status(500).json({
        success: false,
        message:
          "AI returned an invalid ATS analysis. Please try again.",
      });
    }

    // ==========================================
    // SCORE
    // ==========================================

    const atsScore =
      Number(
        analysis.atsScore
      );

    if (
      Number.isNaN(
        atsScore
      ) ||
      atsScore < 0 ||
      atsScore > 100
    ) {
      return res.status(500).json({
        success: false,
        message:
          "AI returned an invalid ATS score.",
      });
    }

    // ==========================================
    // ARRAYS
    // ==========================================

    const strengths =
      Array.isArray(
        analysis.strengths
      )
        ? analysis.strengths
        : [];

    const weaknesses =
      Array.isArray(
        analysis.weaknesses
      )
        ? analysis.weaknesses
        : [];

    const suggestions =
      Array.isArray(
        analysis.suggestions
      )
        ? analysis.suggestions
        : [];

    // ==========================================
    // SAVE
    // ==========================================

    const resume =
      await Resume.findOneAndUpdate(
        {
          user:
            req.user._id,
        },
        {
          user:
            req.user._id,

          atsScore:
            Math.round(
              atsScore
            ),

          strengths,

          weaknesses,

          suggestions,

          analyzed: true,

          resumeFile:
            req.file.originalname,

          resumeText,
        },
        {
          new: true,
          upsert: true,
        }
      );

    console.log(
      "Resume ATS saved:",
      resume.atsScore
    );

    // ==========================================
    // DELETE UPLOAD
    // ==========================================

    if (
      filePath &&
      fs.existsSync(
        filePath
      )
    ) {
      try {
        fs.unlinkSync(
          filePath
        );
      } catch (error) {
        console.error(
          "Upload delete error:",
          error.message
        );
      }
    }

    filePath = null;

    console.log(
      "=========================================="
    );

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,

      message:
        "Resume analyzed successfully.",

      analysis: {
        atsScore:
          resume.atsScore,

        strengths:
          resume.strengths,

        weaknesses:
          resume.weaknesses,

        suggestions:
          resume.suggestions,
      },
    });
  } catch (error) {
    console.error(
      "=========================================="
    );

    console.error(
      "Resume Analysis Error:",
      error
    );

    console.error(
      "=========================================="
    );

    // ==========================================
    // DELETE UPLOAD
    // ==========================================

    if (
      filePath &&
      fs.existsSync(
        filePath
      )
    ) {
      try {
        fs.unlinkSync(
          filePath
        );
      } catch (deleteError) {
        console.error(
          "File delete error:",
          deleteError.message
        );
      }
    }

    // ==========================================
    // GEMINI QUOTA
    // ==========================================

    if (
      error.status ===
      429
    ) {
      return res.status(429).json({
        success: false,
        message:
          "AI quota limit reached. Please try again later.",
      });
    }

    // ==========================================
    // GEMINI BUSY
    // ==========================================

    if (
      error.status ===
      503
    ) {
      return res.status(503).json({
        success: false,
        message:
          "Gemini is temporarily overloaded. Please try again in a few seconds.",
      });
    }

    // ==========================================
    // GENERAL ERROR
    // ==========================================

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Resume analysis failed.",
    });
  }
};

// ==========================================
// EXPORT
// ==========================================

module.exports = {
  analyzeResume,
};