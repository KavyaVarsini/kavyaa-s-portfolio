import { ShoppingBag, Lock, Activity, Cpu, Search, Sparkles } from "lucide-react";

interface ProjectVisualPreviewProps {
  type: "shopsphere" | "powerloom" | "femmora";
}

/**
 * Bespoke architectural UI previews derived strictly from each project's
 * documented features and tech stack (zero stock photography).
 */
export default function ProjectVisualPreview({ type }: ProjectVisualPreviewProps) {
  if (type === "shopsphere") {
    return (
      <div className="w-full h-full p-5 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#0F241C] via-[#132E24] to-[#0B1410] text-[#F6F3EC] select-none">
        {/* Browser Chrome */}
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

        {/* Storefront UI Blueprint */}
        <div className="my-auto py-5 grid grid-cols-12 gap-4 items-center">
          <div className="col-span-12 sm:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#34B384]/15 border border-[#34B384]/35 font-mono text-[10px] uppercase tracking-wider text-[#34B384]">
              <ShoppingBag size={11} />
              MERN Commerce Engine
            </span>
            <h4 className="font-serif text-2xl sm:text-3xl font-semibold leading-tight">
              Dynamic Catalog &amp; Persistent Cart APIs
            </h4>
            <div className="flex flex-wrap gap-2 pt-1">
              {["/api/products", "/api/auth/jwt", "/api/cart", "/api/orders"].map((ep) => (
                <span
                  key={ep}
                  className="px-2.5 py-1 rounded bg-black/30 border border-white/10 font-mono text-[10px] text-[#C8D2CC]"
                >
                  {ep}
                </span>
              ))}
            </div>
          </div>

          <div className="col-span-12 sm:col-span-5 grid grid-cols-2 gap-2.5">
            {[
              { name: "Catalog Filter", tag: "MongoDB Query" },
              { name: "Cart State", tag: "React Context" },
              { name: "JWT Guard", tag: "Express Middleware" },
              { name: "Order Flow", tag: "REST Dispatch" },
            ].map((card) => (
              <div
                key={card.name}
                className="p-3 rounded-xl bg-white/[0.04] border border-white/10"
              >
                <div className="w-6 h-1 rounded-full bg-[#34B384] mb-2.5" />
                <div className="font-condensed text-sm font-bold uppercase tracking-wide">
                  {card.name}
                </div>
                <div className="font-mono text-[9px] text-[#9AA8A0] mt-0.5">
                  {card.tag}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Telemetry */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px] text-[#9AA8A0]">
          <span>MongoDB · Express · React · Node</span>
          <span className="text-[#34B384]">Full-Stack Capstone</span>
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
            -40% Shift Conflicts
          </span>
        </div>

        <div className="my-auto py-5 space-y-4">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "Shift Engine", val: "Automated" },
              { label: "Conflict Drop", val: "40%" },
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

          {/* Industrial Loom Shift Rows */}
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

  // Femmora Lookbook Preview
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
