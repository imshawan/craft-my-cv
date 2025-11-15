import { NextRequest, NextResponse } from "next/server";
import puppeteer from "puppeteer";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const baseUrl =
      process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();

    // ✅ Inject JSON into window before any script runs
    await page.evaluateOnNewDocument((data) => {
      (window as any).__RESUME_DATA__ = data;
    }, body);

    await page.goto(`${baseUrl}/resume/print`, {
      waitUntil: "networkidle0",
    });

    const pdfBuffer = (await page.pdf({
      format: "A4",
      printBackground: true,
      // margin: {
      //   top: "10mm",
      //   right: "10mm",
      //   bottom: "10mm",
      //   left: "10mm",
      // },
    })) as Buffer; // Cast to Buffer so NextResponse accepts it cleanly

    await browser.close();

    const pdfArrayBuffer = pdfBuffer.buffer.slice(
      pdfBuffer.byteOffset,
      pdfBuffer.byteOffset + pdfBuffer.byteLength
    );

    return new NextResponse(pdfArrayBuffer as any, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="resume.pdf"',
      },
    });
  } catch (error) {
    console.error("PDF export error", error);
    return NextResponse.json(
      { message: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
