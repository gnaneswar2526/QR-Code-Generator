import { useEffect, useMemo, useState, ChangeEvent } from "react";
import QRCode from "qrcode";
import "./index.css";

type QRType = "link" | "text" | "contact" | "wifi";

export default function App() {
  const [type, setType] = useState<QRType>("link");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("#252b63");
  const [size, setSize] = useState(320);
  const [qrCode, setQrCode] = useState("");

  const qrContent = useMemo(() => {
    if (!content.trim()) return "";

    if (type === "wifi") {
      return `WIFI:T:WPA;S:${content};P:;;`;
    }

    if (type === "contact") {
      return [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${content}`,
        "END:VCARD",
      ].join("\n");
    }

    return content.trim();
  }, [content, type]);

  useEffect(() => {
    if (!qrContent) {
      setQrCode("");
      return;
    }

    QRCode.toDataURL(qrContent, {
      width: size,
      margin: 2,
      color: {
        dark: color,
        light: "#fffdf7",
      },
    }).then(setQrCode);
  }, [qrContent, color, size]);

  function downloadQRCode() {
    if (!qrCode) return;

    const link = document.createElement("a");
    link.href = qrCode;
    link.download = "qrcode.png";
    link.click();
  }

  return (
    <main className="app">
      <header className="header">
        <div className="logo">
          <span className="logo-icon">⌗</span>
          <strong>clearcode</strong>
        </div>

        <span className="private-label">Private by design</span>
      </header>

      <section className="hero">
        <p className="eyebrow">QR CODE UTILITY / 01</p>
        <h1>
          Make a code.
          <br />
          <span>Move on.</span>
        </h1>
        <p>
          Turn a link, message, contact, or network into a clean QR code in
          seconds.
        </p>
      </section>

      <section className="workspace">
        <div className="panel">
          <h2>What should this code hold?</h2>
          <p className="description">Choose a format, then add your details.</p>

          <div className="type-buttons">
            {(["link", "text", "contact", "wifi"] as QRType[]).map(
              (item) => (
                <button
                  key={item}
                  className={type === item ? "type-button active" : "type-button"}
                  onClick={() => setType(item)}
                >
                  {item === "link" && "Link"}
                  {item === "text" && "Message"}
                  {item === "contact" && "Contact"}
                  {item === "wifi" && "Wi-Fi"}
                </button>
              ),
            )}
          </div>

          <label htmlFor="content">Content</label>

          <textarea
            id="content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder={
              type === "link"
                ? "https://yourwebsite.com"
                : "Enter content to encode..."
            }
          />

          <div className="options">
            <div>
              <label htmlFor="color">Code color</label>
              <input
                id="color"
                type="color"
                value={color}
                onChange={(event) => setColor(event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="size">Export size</label>
              <select
                id="size"
                value={size}
                onChange={(event) => setSize(Number(event.target.value))}
              >
                <option value={220}>Small · 220px</option>
                <option value={320}>Medium · 320px</option>
                <option value={420}>Large · 420px</option>
              </select>
            </div>
          </div>
        </div>

        <div className="panel preview-panel">
          {qrCode ? (
            <img className="qr-image" src={qrCode} alt="Generated QR code" />
          ) : (
            <div className="empty-preview">
              <div className="empty-icon">⌗</div>
              <h3>Your code will appear here</h3>
              <p>Start typing on the left and your QR code will update instantly.</p>
            </div>
          )}

          <button
            className="download-button"
            onClick={downloadQRCode}
            disabled={!qrCode}
          >
            Download PNG
          </button>
        </div>
      </section>
    </main>
  );
}