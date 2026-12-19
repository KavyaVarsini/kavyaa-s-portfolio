import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Lock, Activity, Cpu, Search, Sparkles, Maximize2 } from "lucide-react";
import type { ProjectScreenshot } from "../data/portfolioData";

interface ProjectVisualPreviewProps {
  type: "shopsphere" | "powerloom" | "femmora";
  screenshots?: ProjectScreenshot[];
  title?: string;
  onExpand?: () => void;
  fitMode?: "cover" | "contain";
}

/**
 * Renders real project screenshots with an interactive view switcher (e.g. Customer vs Admin)
 * when provided, or bespoke architectural UI previews when screenshots are not yet attached.
 */
export default function ProjectVisualPreview({
  type,
  screenshots,
  title = "Project",
  onExpand,
  fitMode = "cover",
}: ProjectVisualPreviewProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (screenshots && screenshots.length > 0) {
    const activeShot = screenshots[activeIdx] || screenshots[0];

    return (
      <div className="w-full h-full flex flex-col bg-[#0B100E] text-[#F6F3EC] select-none">
        {/* Top Browser & Customer/Admin View Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 border-b border-white/10 bg-[#101814] shrink-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            {screenshots.map((shot, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={shot.label}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx(idx);
                  }}
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer border ${
                    selected
                      ? "bg-[#34B384] text-[#0B100E] border-[#34B384] font-semibold"
                      : "bg-white/[0.04] text-[#C8D2CC] border-white/10 hover:border-[#34B384]/50 hover:text-white"
                  }`}
                >
                  {shot.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-0.5 rounded-full font-mono text-[9px] uppercase tracking-[0.14em] border ${
                activeShot.group === "Customer"
                  ? "bg-sky-500/15 border-sky-400/30 text-sky-300"
                  : activeShot.group === "Supervisor"
                  ? "bg-amber-500/15 border-amber-400/35 text-amber-300"
                  : activeShot.group === "Admin"
                  ? "bg-[#34B384]/15 border-[#34B384]/35 text-[#34B384]"
                  : "bg-white/10 border-white/15 text-[#DDD5C7]"
              }`}
            >
              {activeShot.group === "Supervisor"
                ? "Supervisor Session"
                : `${activeShot.group} Page`}
            </span>

            {onExpand && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onExpand();
                }}
                aria-label={`Expand ${title} preview`}
                className="w-7 h-7 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-white hover:border-[#34B384] transition-colors cursor-pointer"
              >
                <Maximize2 size={12} />
              </button>
            )}
          </div>
        </div>

        {/* Real Screenshot Viewport */}
        <div
          onClick={onExpand}
          className={`relative flex-1 min-h-0 overflow-hidden bg-[#0A0E17] ${
            onExpand ? "cursor-pointer" : ""
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeShot.src}
              src={activeShot.src}
              alt={`${title} — ${activeShot.label}`}
              loading="lazy"
              initial={{ opacity: 0.35, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.25 }}
              className={`w-full h-full ${
                fitMode === "contain"
                  ? "object-contain"
                  : "object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              }`}
            />
          </AnimatePresence>
        </div>

        {/* Caption Strip */}
        <div className="px-4 py-2 border-t border-white/10 bg-[#101814] flex items-center justify-between gap-3 shrink-0">
          <p className="font-mono text-[10px] text-[#C8D2CC] truncate">
            {activeShot.caption}
          </p>
          <span className="font-mono text-[10px] text-[#34B384] shrink-0">
            {activeIdx + 1}/{screenshots.length}
          </span>
        </div>
      </div>
    );
  }

  if (type === "shopsphere") {
    return (
      <div className="w-full h-full p-5 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#0F241C] via-[#132E24] to-[#0B1410] text-[#F6F3EC] select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#34B384]" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          </div>
          <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] tracking-wider text-[#C8D2CC]">
            shopsphere-livid-gamma.vercel.app
          </div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#34B384]">
            <Lock size={11} />
            <span>JWT Auth</span>
          </div>
        </div>

        <div className="my-auto py-5 grid grid-cols-12 gap-4 items-center">
          <div className="col-span-12 sm:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#34B384]/15 border border-[#34B384]/35 font-mono text-[10px] uppercase tracking-wider text-[#34B384]">
              <ShoppingBag size={11} />
              MERN Commerce Engine
            </span>
            <h4 className="font-serif text-2xl sm:text-3xl font-semibold leading-tight">
              Dynamic Catalog &amp; Persistent Cart APIs
            </h4>
          </div>
        </div>
      </div>
    );
  }

  if (type === "powerloom") {
    return (
      <div className="w-full h-full p-5 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#141B17] via-[#1B2520] to-[#0D120F] text-[#F6F3EC] select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#34B384]">
            <Activity size={13} />
            <span>Flask · SQLite Production Portal</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#34B384]/20 border border-[#34B384]/40 font-mono text-[10px] text-[#34B384] font-semibold">
            Shift &amp; Loom Monitor
          </span>
        </div>

        <div className="my-auto py-5 space-y-4">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "Shift Engine", val: "Automated" },
              { label: "Worker Logs", val: "Tracked" },
              { label: "Export Mode", val: "Audit CSV" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-3 rounded-xl bg-white/[0.04] border border-white/10"
              >
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#9AA8A0]">
                  {stat.label}
                </div>
                <div className="font-condensed text-xl font-bold text-[#F6F3EC] mt-0.5">
                  {stat.val}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#9AA8A0] uppercase">
              <span>Loom Allocation Matrix</span>
              <span className="inline-flex items-center gap-1 text-[#34B384]">
                <Cpu size={11} />
                Active Log
              </span>
            </div>
            {[
              { unit: "Shift A · Morning", bar: "88%", note: "Synced" },
              { unit: "Shift B · Evening", bar: "76%", note: "Balanced" },
              { unit: "Salary & Output Audit", bar: "100%", note: "Verified SQLite" },
            ].map((row) => (
              <div key={row.unit} className="space-y-1">
                <div className="flex justify-between font-mono text-[10px] text-[#C8D2CC]">
                  <span>{row.unit}</span>
                  <span className="text-[#84A98C]">{row.note}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#34B384]"
                    style={{ width: row.bar }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px] text-[#9AA8A0]">
          <span>kavyasenthil05.pythonanywhere.com</span>
          <span className="text-[#DDD5C7]">Industrial Operations</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full p-5 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#2B2520] via-[#3A322B] to-[#1E1915] text-[#F6F3EC] select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <span className="font-serif italic text-lg tracking-wide text-[#F6F3EC]">
          Femmora Atelier
        </span>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] text-[#DDD5C7]">
          <Search size={10} />
          <span>Real-Time Filter UI</span>
        </div>
      </div>

      <div className="my-auto py-5 grid grid-cols-12 gap-3.5 items-stretch">
        <div className="col-span-7 p-4 rounded-xl bg-[#F6F3EC]/8 border border-[#DDD5C7]/20 flex flex-col justify-between">
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#DDD5C7]">
            <Sparkles size={11} />
            <span>Lookbook Grid</span>
          </div>
          <div className="my-3">
            <div className="font-serif italic text-2xl text-[#F6F3EC]">
              Responsive Fashion Commerce
            </div>
            <p className="text-[11px] text-[#DDD5C7]/80 mt-1">
              Semantic HTML5, Bootstrap Grid &amp; Vanilla JS Cart Module
            </p>
          </div>
          <div className="flex gap-1.5">
            <span className="h-1.5 w-10 rounded-full bg-[#DDD5C7]" />
            <span className="h-1.5 w-5 rounded-full bg-white/25" />
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-2.5">
          {["Catalog Search", "Cart Drawer", "Mobile Grid"].map((item, idx) => (
            <div
              key={item}
              className="flex-1 p-3 rounded-xl bg-black/25 border border-white/10 flex items-center justify-between"
            >
              <span className="font-condensed text-sm uppercase tracking-wide text-[#F6F3EC]">
                {item}
              </span>
              <span className="font-mono text-[10px] text-[#DDD5C7]">
                0{idx + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px] text-[#DDD5C7]/75">
        <span>femmora-frontend.vercel.app</span>
        <span>HTML5 · CSS3 · Bootstrap · JS</span>
      </div>
    </div>
  );
}
