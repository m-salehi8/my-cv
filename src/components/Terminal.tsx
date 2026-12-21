import React, { useState, useEffect, useRef } from "react";
import { TERMINAL_COMMANDS, PROFILE, SKILLS, PROJECTS } from "../data/resume";
import { Terminal as TerminalIcon, CornerDownLeft, Trash2 } from "lucide-react";

interface TerminalProps {
  onOpenCvModal?: () => void;
  lang?: "en" | "fa";
}

interface CommandHistoryEntry {
  command: string;
  output: string[];
  isError?: boolean;
}

export default function Terminal({ onOpenCvModal, lang = "en" }: TerminalProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [inputVal, setInputVal] = useState<string>("");
  const [history, setHistory] = useState<CommandHistoryEntry[]>([
    {
      command: "salehi --info",
      output: TERMINAL_COMMANDS[0].output,
    },
  ]);

  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isFirstRender = useRef(true);
  // Set after mount so the prerendered HTML doesn't bake in the build date.
  const [today, setToday] = useState("");
  useEffect(() => setToday(new Date().toLocaleDateString()), []);

  const handleSelectTab = (idx: number) => {
    setActiveTab(idx);
    const cmd = TERMINAL_COMMANDS[idx];
    setHistory((prev) => [
      ...prev,
      {
        command: cmd.command,
        output: cmd.output,
      },
    ]);
  };

  const handleRunCommand = (cmdToRun: string) => {
    const raw = cmdToRun.trim();
    if (!raw) return;

    const lower = raw.toLowerCase();

    let output: string[] = [];
    let isError = false;

    if (lower === "clear" || lower === "cls") {
      setHistory([]);
      setInputVal("");
      return;
    } else if (lower === "help") {
      output = [
        "Available CLI commands:",
        "  info | whoami       Display bio, experience & current availability",
        "  stack | skills      List backend, database & devops competencies",
        "  experience | exp    Show career timeline and enterprise roles",
        "  projects            Display featured engineering architecture builds",
        "  contact             Show email, phone and Telegram handles",
        "  curl /health        Simulate REST API healthcheck response",
        "  cv | resume         Launch CV viewer and PDF download modal",
        "  clear               Reset terminal output buffer",
        "  (there are a few hidden ones: try ls, git log, coffee)",
      ];
    } else if (lower === "info" || lower === "whoami" || lower === "salehi --info") {
      output = TERMINAL_COMMANDS[0].output;
    } else if (lower === "stack" || lower === "skills" || lower === "salehi --stack") {
      output = TERMINAL_COMMANDS[1].output;
    } else if (lower === "experience" || lower === "exp" || lower === "salehi --experience") {
      output = TERMINAL_COMMANDS[2].output;
    } else if (lower === "contact" || lower === "salehi --contact") {
      output = TERMINAL_COMMANDS[3].output;
    } else if (lower === "projects") {
      output = PROJECTS.map(
        (p) => `▸ [${p.index}] ${p.title} (${p.period}) — Stack: ${p.tags.join(", ")}`
      );
    } else if (lower.includes("curl") || lower.includes("health")) {
      output = [
        "HTTP/2 200 OK",
        "content-type: application/json",
        "server: uvicorn (FastAPI)",
        "{",
        '  "status": "healthy",',
        '  "uptime": "99.98%",',
        '  "postgresql": "connected (pg_pool active)",',
        '  "redis_cache": "hit_rate 94.6%",',
        '  "rabbitmq_workers": 8',
        "}",
      ];
    } else if (lower === "cv" || lower === "resume") {
      if (onOpenCvModal) {
        onOpenCvModal();
        output = ["Opening official CV PDF viewer..."];
      } else {
        output = [`Resume PDF available at: ${PROFILE.email}`];
      }
    } else if (lower === "ls" || lower === "ls -la") {
      output = ["drwxr-xr-x  projects/", "drwxr-xr-x  experience/", "-rw-r--r--  cv.pdf", "-rw-r--r--  README.md"];
    } else if (lower === "pwd") {
      output = ["/home/salehi/tehran"];
    } else if (lower === "date") {
      output = [new Date().toString()];
    } else if (lower === "git log" || lower === "git log --oneline") {
      output = ["e4c9a1f (HEAD -> main) ship it", "7b20d3c add retry with backoff", "a91f5e8 it works on my machine", "3d6c0b2 initial commit"];
    } else if (lower === "coffee" || lower === "brew coffee") {
      output = ["HTTP/1.1 418 I'm a teapot", "The requested entity body is short and stout."];
    } else if (lower.startsWith("sudo")) {
      output = ["salehi is not in the sudoers file. This incident will be reported."];
      isError = true;
    } else if (lower.startsWith("rm ")) {
      output = ["nice try. backups are on a cron job, and the cron job has backups."];
      isError = true;
    } else if (lower === "vim" || lower === "vi") {
      output = ["You are now in vim. There is no escape.", "(just kidding: type :q)"];
    } else if (lower === ":q" || lower === "exit") {
      output = ["logout: nothing to leave, this is a website."];
    } else if (lower.startsWith("hire") || lower === "sudo hire me") {
      output = ["200 OK  offer_accepted=pending", "Try `contact` for the fastest route."];
    } else if (lower.startsWith("echo ")) {
      output = [raw.slice(5)];
    } else {
      isError = true;
      output = [
        `zsh: command not found: ${raw}`,
        "Type 'help' or click the quick action chips below for valid commands.",
      ];
    }

    setHistory((prev) => [
      ...prev,
      {
        command: raw,
        output,
        isError,
      },
    ]);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleRunCommand(inputVal);
    }
  };

  // Auto-scroll internal terminal buffer only when history is added (prevent scrolling window/page)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTo({
        top: terminalBodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [history]);

  const quickPills = [
    { label: "whoami", cmd: "whoami" },
    { label: "stack", cmd: "stack" },
    { label: "experience", cmd: "experience" },
    { label: "projects", cmd: "projects" },
    { label: "curl /health", cmd: "curl /health" },
    { label: "clear", cmd: "clear" },
  ];

  return (
    <div
      data-testid="hero-terminal"
      dir="ltr"
      className="rounded-2xl border border-[rgba(246,240,230,0.12)] bg-[#121014]/95 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm flex flex-col text-left"
    >
      {/* Top Window Bar */}
      <div className="flex items-center justify-between border-b border-[rgba(246,240,230,0.08)] px-4 py-3 bg-[#09080a]/80">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
        </div>
        <div className="text-[#c4b8a8] text-[11px] sm:text-xs tracking-wider flex items-center gap-1.5 min-w-0 px-2">
          <TerminalIcon className="w-3.5 h-3.5 text-[#e2a15c] shrink-0" />
          <span className="truncate">salehi@backend ~ zsh<span className="hidden sm:inline"> (interactive)</span></span>
        </div>
        <button
          onClick={() => setHistory([])}
          title="Clear screen"
          aria-label="Clear screen"
          className="text-[#8f8478] hover:text-[#f6f0e6] transition-colors p-1.5 rounded-md min-h-[32px] min-w-[32px] flex items-center justify-center"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Tabs Row (--info, --stack, --experience, --contact) */}
      <div className="flex flex-wrap items-center gap-2 px-3 sm:px-4 py-2 border-b border-[rgba(246,240,230,0.08)] bg-[#09080a]/40">
        {TERMINAL_COMMANDS.map((c, i) => (
          <button
            key={c.id}
            onClick={() => handleSelectTab(i)}
            className={`px-2.5 sm:px-3 py-1 rounded-md text-xs tracking-wider transition-colors whitespace-nowrap shrink-0 ${
              activeTab === i
                ? "bg-[#e2a15c]/15 border border-[#e2a15c]/40 text-[#e2a15c] font-medium"
                : "bg-white/5 border border-white/5 text-[#8f8478] hover:text-[#f6f0e6] hover:bg-white/10"
            }`}
          >
            --{c.id}
          </button>
        ))}
      </div>

      {/* Scrollable Terminal Output Buffer */}
      <div
        ref={terminalBodyRef}
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
        className="p-4 sm:p-5 h-[260px] sm:h-[320px] overflow-y-auto space-y-4 cursor-text"
      >
        <div className="text-[11px] text-[#8f8478] mb-2 leading-relaxed">
          Last login: {today || "—"} on ttys004 · Type <span className="text-[#e2a15c] font-semibold">'help'</span> for available commands.
        </div>

        {history.map((entry, idx) => (
          <div key={idx} className="space-y-1.5">
            {/* Command Prompt */}
            <div className="flex items-center gap-2 text-[#c4b8a8]">
              <span className="text-[#e2a15c] font-bold select-none">➜</span>
              <span className="text-[#8fcfc4] select-none">~</span>
              <span className="text-[#f6f0e6] font-semibold">{entry.command}</span>
            </div>

            {/* Output Lines */}
            <div
              className={`pl-4 font-mono text-xs leading-relaxed ${
                entry.isError ? "text-rose-400" : "text-[#c4b8a8]"
              }`}
            >
              {entry.output.map((line, lIdx) => {
                const isKey = line.includes('": "') || line.includes("▸");
                const isHighlighted =
                  line.includes("FastAPI") ||
                  line.includes("Python") ||
                  line.includes("open_to_opportunities") ||
                  line.includes("200 OK");

                return (
                  <div
                    key={lIdx}
                    className={
                      isHighlighted
                        ? "text-[#f0c48a] font-medium"
                        : isKey
                        ? "text-[#f6f0e6]"
                        : "text-[#8f8478]"
                    }
                  >
                    {line}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Live Interactive Input Line */}
        <div className="flex items-center gap-2 text-[#c4b8a8] pt-1">
          <span className="text-[#e2a15c] font-bold select-none">➜</span>
          <span className="text-[#8fcfc4] select-none">~</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help' or command here..."
            aria-label="Terminal command"
            className="flex-1 bg-transparent border-none outline-none text-[#f6f0e6] font-mono text-xs sm:text-sm placeholder:text-[#8f8478] focus:ring-0"
          />
        </div>
      </div>

      {/* Mobile Quick Tap Action Bar */}
      <div className="px-3 sm:px-4 py-2.5 border-t border-[rgba(246,240,230,0.08)] bg-[#09080a]/60 flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <span className="text-[10px] text-[#8f8478] uppercase font-mono mr-1">Quick:</span>
          {quickPills.map((pill) => (
            <button
              key={pill.cmd}
              onClick={() => handleRunCommand(pill.cmd)}
              className="px-2 py-1 rounded text-[11px] font-mono bg-white/5 hover:bg-[#e2a15c]/20 hover:text-[#e2a15c] text-[#c4b8a8] border border-[rgba(246,240,230,0.08)] transition-colors whitespace-nowrap min-h-[28px]"
            >
              {pill.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => handleRunCommand(inputVal)}
          disabled={!inputVal.trim()}
          className="p-1.5 rounded-lg bg-[#e2a15c]/10 text-[#e2a15c] hover:bg-[#e2a15c]/20 disabled:opacity-30 transition-colors"
          title="Send command"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
