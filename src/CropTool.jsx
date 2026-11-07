"use client";

import { useRef, useState } from "react";
import { DEFAULT_PRESETS } from "./presets.js";
import { PLATFORMS, PLATFORM_ORDER } from "./platforms.js";
import { CropAreaError } from "./cropGeometry.js";
import Preview from "./Preview.jsx";
import Icon from "./Icon.jsx";

const pct = (v) => String(Math.round(v * 1000) / 10);
const sizeLabel = (n) =>
  n < 1048576
    ? `${Math.max(1, Math.round(n / 1024))} KB`
    : `${(n / 1048576).toFixed(1)} MB`;
const accent = (text) =>
  text.split(/(Meesho & Flipkart|Flipkart & Meesho|Flipkart|Meesho)/).map(
    (part, index) =>
      index % 2 ? (
        <span key={index} className="accent">
          {part}
        </span>
      ) : (
        part
      ),
  );

export default function CropTool({ initialPlatform, heading, intro }) {
  const [platform, setPlatform] = useState(initialPlatform);
  const [box, setBox] = useState(DEFAULT_PRESETS[initialPlatform]);
  const [files, setFiles] = useState([]);
  const [sortBySku, setSortBySku] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [autoDetect, setAutoDetect] = useState(PLATFORMS[initialPlatform].auto);
  const [showPreview, setShowPreview] = useState(false);
  const [copyError, setCopyError] = useState("");
  const input = useRef(null);

  const pickPlatform = (nextPlatform) => {
    setPlatform(nextPlatform);
    setAutoDetect(PLATFORMS[nextPlatform].auto);
    setBox(DEFAULT_PRESETS[nextPlatform]);
    setResult(null);
    setCopyError("");
  };
  const setField = (key, value) =>
    setBox((current) => ({
      ...current,
      [key]: Math.min(Math.max(Number(value) / 100, 0), 1),
    }));

  const addFiles = (list) => {
    const pdfs = [...list].filter(
      (file) =>
        file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"),
    );
    if (!pdfs.length)
      return setError("Choose PDF files downloaded from your seller panel.");
    setError("");
    setResult(null);
    setFiles((current) => [...current, ...pdfs]);
  };

  const run = async () => {
    setBusy(true);
    setError("");
    setCopyError("");
    try {
      const { cropLabels } = await import("./cropper.js");
      const cropped = await cropLabels(files, box, {
        sortBySku,
        autoDetect,
        platform,
      });
      setResult(cropped);
      setShowPreview(true);
    } catch (e) {
      console.error("Failed to crop shipping label PDFs:", e);
      setError(
        e instanceof CropAreaError
          ? e.message
          : "Could not read this PDF. Check that it is an unlocked label PDF for the platform you selected.",
      );
    } finally {
      setBusy(false);
    }
  };

  const download = (blob, name) => {
    const anchor = document.createElement("a");
    anchor.href = URL.createObjectURL(blob);
    anchor.download = name;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
  };
  const fileName = result
    ? `Labels_${PLATFORMS[platform].name}_${result.count}.pdf`
    : "";
  const downloadResult = () =>
    download(new Blob([result.bytes], { type: "application/pdf" }), fileName);
  const copyPicklist = async () => {
    setCopyError("");
    try {
      await navigator.clipboard.writeText(
        result.picklist.map(([sku, quantity]) => `${sku}\t${quantity}`).join("\n"),
      );
    } catch (error) {
      console.error("Could not copy the SKU picklist:", error);
      setCopyError("Clipboard access failed. You can select and copy the picklist manually.");
    }
  };
  const reset = () => {
    setFiles([]);
    setResult(null);
    setError("");
    setCopyError("");
    setShowPreview(false);
    if (input.current) input.current.value = "";
  };

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <i /> 100% Free &bull; No Upload &bull; Works in Browser
          </div>
          <h1>{accent(heading)}</h1>
          <p>{intro}</p>
          <div
            className="market-switch"
            role="group"
            aria-label="Marketplace"
          >
            {PLATFORM_ORDER.map((marketplace) => (
              <button
                key={marketplace}
                type="button"
                aria-pressed={platform === marketplace}
                className={`market-option${
                  platform === marketplace ? " selected" : ""
                }`}
                disabled={busy}
                onClick={() => pickPlatform(marketplace)}
              >
                {PLATFORMS[marketplace].name}
              </button>
            ))}
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-circle" />
          <div className="label-illustration back-label">
            <i />
            <i />
            <b />
          </div>
          <div className="label-illustration front-label">
            <small>SHIPPING LABEL</small>
            <strong>DELIVERY</strong>
            <span />
            <small>TRACKING &middot; 4028 6913</small>
          </div>
          <span className="art-market flip">Flipkart</span>
          <span className="art-market meesho">Meesho</span>
          <span className="art-scissors">
            <Icon name="scissors" size={26} />
          </span>
        </div>
      </section>
      <section
        className="tool-card"
        id="label-tool"
        aria-label="Shipping label crop tool"
        aria-busy={busy}
      >
        {result ? (
          <section className="success-panel" aria-live="polite">
            <span className="success-check">
              <Icon name="check" size={30} />
            </span>
            <h2>Labels Cropped Successfully!</h2>
            <p>
              {result.count} {result.count === 1 ? "label has" : "labels have"}{" "}
              been cropped and merged into a single PDF.
            </p>
            <button className="button-primary big" onClick={downloadResult}>
              <Icon name="download" size={18} /> Download Cropped PDF
            </button>
            <div className="success-actions">
              <button
                className="button-secondary"
                onClick={() => setShowPreview(true)}
              >
                Preview Result
              </button>
              <button className="button-secondary" onClick={reset}>
                <Icon name="refresh" size={16} /> Crop Another PDF
              </button>
            </div>
            {result.undetected > 0 && (
              <p className="error">
                Label position was not found on {result.undetected} page
                {result.undetected > 1 ? "s" : ""}; the fine-tune area was used.
                Check the preview.
              </p>
            )}
            {result.picklist.length > 0 && (
              <div className="picklist-box">
                <strong>SKU picklist</strong>
                <table aria-label="SKU picklist">
                  <thead>
                    <tr>
                      <th>SKU</th>
                      <th>Qty</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.picklist.map(([sku, quantity]) => (
                      <tr key={sku}>
                        <td>{sku}</td>
                        <td>{quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button className="text-button" onClick={copyPicklist}>
                  Copy picklist
                </button>
                {copyError && (
                  <p className="error" role="alert">
                    {copyError}
                  </p>
                )}
              </div>
            )}
            <p className="privacy-note">
              <Icon name="shield" size={14} /> All processing was done in your
              browser. Your files are not uploaded to any server.
            </p>
          </section>
        ) : (
          <>
            <div
              className="dropzone"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                if (busy) return;
                addFiles(event.dataTransfer.files);
              }}
            >
              <input
                ref={input}
                type="file"
                accept="application/pdf,.pdf"
                multiple
                disabled={busy}
                aria-label="Choose shipping label PDF files"
                onChange={(event) => {
                  addFiles(event.target.files);
                  event.target.value = "";
                }}
              />
              <span className="upload-icon">
                <Icon name="upload" size={44} />
              </span>
              <div className="drop-copy">
                <strong>Drag &amp; drop your PDF here</strong>
                <span>
                  or <u>click to browse</u> files
                </span>
                <small>
                  Supports {PLATFORMS[platform].name} shipping label PDFs,
                  including multi-page files.
                </small>
                <button
                  type="button"
                  className="button-primary"
                  disabled={busy}
                  onClick={() => input.current?.click()}
                >
                  <Icon name="folder" size={17} /> Browse Files
                </button>
              </div>
            </div>
            {files.length > 0 && (
              <div className="file-list" aria-label="Selected PDF files">
                {files.map((file, index) => (
                  <div
                    className="file-row"
                    key={`${file.name}-${file.size}-${index}`}
                  >
                    <span className="file-icon">
                      <Icon name="file" size={26} />
                    </span>
                    <span className="file-name">
                      <strong>{file.name}</strong>
                      <small>{sizeLabel(file.size)}</small>
                    </span>
                    <span className="file-status">
                      <Icon name="check" size={15} /> Ready
                    </span>
                    <button
                      type="button"
                      className="icon-button"
                      disabled={busy}
                      onClick={() =>
                        setFiles((current) =>
                          current.filter((_, fileIndex) => fileIndex !== index),
                        )
                      }
                      aria-label={`Remove ${file.name}`}
                    >
                      <Icon name="trash" size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
            {!PLATFORMS[platform].auto && (
              <p className="platform-note">
                Auto-detect is built for Flipkart and Meesho. For{" "}
                {PLATFORMS[platform].name}, set the crop area in Advanced crop
                settings below, then check the preview before printing.
              </p>
            )}
            <div className="settings">
              <label className="setting-row">
                <input
                  type="checkbox"
                  checked={sortBySku}
                  disabled={busy}
                  onChange={(event) => setSortBySku(event.target.checked)}
                />
                <span className="setting-copy">
                  <strong>Group labels by SKU</strong>
                  <small>
                    Keep labels of the same SKU together in the output PDF.
                  </small>
                </span>
              </label>
              <label className="setting-row">
                <input
                  type="checkbox"
                  checked={autoDetect}
                  disabled={busy}
                  onChange={(event) => setAutoDetect(event.target.checked)}
                />
                <span className="setting-copy">
                  <strong>
                    Auto-detect label position on every page (recommended)
                  </strong>
                  <small>Automatically find label areas on each page.</small>
                </span>
              </label>
            </div>
            <details className="advanced-settings" open={!PLATFORMS[platform].auto}>
              <summary>
                <span>
                  <strong>Advanced crop settings</strong>
                  <small>
                    Fine tune crop area (% of page) -{" "}
                    {autoDetect
                      ? "only used if auto-detect is off or fails"
                      : "used for every page"}
                  </small>
                </span>
                <Icon name="chevron" size={18} />
              </summary>
              <div className="crop-grid">
                {[
                  ["x", "Left"],
                  ["y", "Top"],
                  ["w", "Width"],
                  ["h", "Height"],
                ].map(([key, label]) => (
                  <label key={key}>
                    {label} (%)
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      disabled={busy}
                      value={pct(box[key])}
                      onChange={(event) => setField(key, event.target.value)}
                    />
                  </label>
                ))}
              </div>
            </details>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <button
              className="button-primary crop-button"
              disabled={!files.length || busy}
              onClick={run}
            >
              {busy ? (
                <>
                  <span className="spinner" /> Cropping your labels…
                </>
              ) : (
                <>
                  <Icon name="scissors" size={20} /> Crop Labels{" "}
                  <Icon name="arrow" size={18} />
                </>
              )}
            </button>
          </>
        )}
      </section>
      {result && showPreview && (
        <Preview
          bytes={result.bytes}
          filename={fileName}
          onClose={() => setShowPreview(false)}
        />
      )}
    </>
  );
}
