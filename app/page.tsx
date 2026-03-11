"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Brain,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileBarChart2,
  FileText,
  FolderKanban,
  GraduationCap,
  Home,
  Layers3,
  Lightbulb,
  Menu,
  Rocket,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

const navItems = [
  { key: "dashboard", label: "Dashboard", icon: Home },
  { key: "learn", label: "Learn", icon: BookOpen },
  { key: "projects", label: "Projects", icon: FolderKanban },
  { key: "assessments", label: "Assessments", icon: ClipboardList },
  { key: "flashcards", label: "Flashcards", icon: Layers3 },
  { key: "teacher", label: "Teacher Hub", icon: FileBarChart2 },
];

const subjects = [
  { name: "Mathematics", modules: ["Algebra", "Geometry", "Calculus", "Statistics"], mastery: 78 },
  { name: "Science", modules: ["Biology", "Chemistry", "Physics", "Environmental Science"], mastery: 69 },
  { name: "Technology", modules: ["Coding", "Data", "AI Literacy", "Web Design"], mastery: 84 },
  { name: "Humanities", modules: ["Reading", "Writing", "History", "Psychology"], mastery: 63 },
];

const projects = [
  {
    title: "Design a Smart City",
    subject: "Technology",
    stage: "Prototype",
    progress: 68,
    due: "May 16",
    aiAssist: ["Generate rubric", "Suggest milestones", "Review evidence"],
  },
  {
    title: "Build a Water Quality Investigation",
    subject: "Science",
    stage: "Research",
    progress: 42,
    due: "May 22",
    aiAssist: ["Create research plan", "Draft hypothesis checks", "Summarize sources"],
  },
  {
    title: "Create a Personal Finance Simulator",
    subject: "Mathematics",
    stage: "Testing",
    progress: 81,
    due: "May 28",
    aiAssist: ["Make quiz", "Spot skill gaps", "Refine deliverables"],
  },
];

const lessons = [
  { title: "Linear Functions Foundations", type: "Lesson", mastery: 74, subject: "Mathematics", time: "18 min" },
  { title: "Photosynthesis Systems Thinking", type: "PBL Mini-Lesson", mastery: 62, subject: "Science", time: "22 min" },
  { title: "HTML Structure and Semantic Tags", type: "Lesson", mastery: 88, subject: "Technology", time: "15 min" },
  { title: "Memory and Cognition Basics", type: "Lesson", mastery: 53, subject: "Humanities", time: "19 min" },
];

const flashcards = [
  { front: "Derivative", back: "Instantaneous rate of change of a function." },
  { front: "Mitosis", back: "Cell division process producing two identical daughter cells." },
  { front: "Variable", back: "A named storage location in programming." },
  { front: "Working Memory", back: "Short-term active processing system for information." },
];

const assessments = [
  { name: "Algebra Skills Check", questions: 18, aiMode: "Adaptive difficulty", due: "Today", score: 82 },
  { name: "Biology Concept Quiz", questions: 12, aiMode: "Gap-targeted", due: "Tomorrow", score: 71 },
  { name: "Web Design Readiness Test", questions: 15, aiMode: "Project-aligned", due: "This week", score: 89 },
];

function ShellStat({ title, value, note, icon: Icon }: { title: string; value: string; note: string; icon: any }) {
  return (
    <Card className="rounded-3xl border-white/60 bg-white/90 shadow-sm">
      <CardContent className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-sm font-medium text-slate-600">{title}</div>
          <Icon className="h-4 w-4 text-slate-500" />
        </div>
        <div className="text-3xl font-bold">{value}</div>
        <div className="mt-1 text-sm text-slate-500">{note}</div>
      </CardContent>
    </Card>
  );
}

function SubjectRow({ name, modules, mastery }: { name: string; modules: string[]; mastery: number }) {
  return (
    <Card className="rounded-3xl shadow-sm">
      <CardContent className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-lg font-semibold">{name}</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {modules.map((m) => (
                <Badge key={m} variant="secondary" className="rounded-full">{m}</Badge>
              ))}
            </div>
          </div>
          <div className="min-w-48">
            <div className="mb-2 text-sm font-medium">Mastery {mastery}%</div>
            <Progress value={mastery} className="h-3" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function PBLEdTechPlatform() {
  const [route, setRoute] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [selectedCard, setSelectedCard] = useState(0);
  const [projectIdea, setProjectIdea] = useState("Create a community-based project that teaches data literacy through real local problems.");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredLessons = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return lessons;
    return lessons.filter((l) => `${l.title} ${l.subject} ${l.type}`.toLowerCase().includes(q));
  }, [search]);

  const activeCard = flashcards[selectedCard];

  const Sidebar = (
    <div className="flex h-full flex-col">
      <div className="mb-6 flex items-center gap-3 px-2">
        <div className="rounded-2xl bg-slate-900 p-2 text-white">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <div className="font-semibold">ProjectPilot AI</div>
          <div className="text-xs text-slate-500">PBL + EdTech Platform</div>
        </div>
      </div>

      <div className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = route === item.key;
          return (
            <button
              key={item.key}
              onClick={() => {
                setRoute(item.key);
                setSidebarOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${
                active ? "bg-slate-900 text-white shadow" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-auto rounded-3xl border bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium">
          <Brain className="h-4 w-4" /> AI Conductor
        </div>
        <Progress value={76} className="h-3" />
        <p className="mt-3 text-sm text-slate-600">Prioritizing algebra review, milestone feedback, and evidence quality checks.</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="sticky top-0 hidden h-screen w-72 border-r bg-white/80 p-5 backdrop-blur lg:block">{Sidebar}</aside>

        {sidebarOpen && (
          <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)}>
            <div className="h-full w-72 bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>{Sidebar}</div>
          </div>
        )}

        <div className="flex-1">
          <header className="sticky top-0 z-30 border-b bg-white/85 backdrop-blur">
            <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3">
                <Button variant="outline" size="icon" className="rounded-2xl lg:hidden" onClick={() => setSidebarOpen(true)}>
                  <Menu className="h-4 w-4" />
                </Button>
                <div>
                  <div className="text-sm text-slate-500">Welcome back</div>
                  <h1 className="text-2xl font-bold">Learning Operating System</h1>
                </div>
              </div>
              <div className="hidden items-center gap-3 sm:flex">
                <div className="rounded-2xl border bg-slate-50 px-4 py-2 text-sm text-slate-600">Student: Demo Learner</div>
                <Button className="rounded-2xl">Resume Pathway</Button>
              </div>
            </div>
          </header>

          <main className="px-4 py-6 sm:px-6 lg:px-8">
            {route === "dashboard" && (
              <div className="space-y-8">
                <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
                  <Card className="rounded-[2rem] border-0 bg-slate-900 text-white shadow-xl">
                    <CardContent className="p-8">
                      <Badge className="rounded-full bg-white/15 text-white hover:bg-white/15">AI-orchestrated workflow</Badge>
                      <h2 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight">A real app shell for project-based learning, lessons, quizzes, flashcards, and teacher controls.</h2>
                      <p className="mt-4 max-w-2xl text-slate-300">AI is the conductor behind the scenes: sequencing lessons, assigning tests, scaffolding projects, checking evidence, and deciding the next best action.</p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <Button className="rounded-2xl bg-white text-slate-900 hover:bg-slate-100" onClick={() => setRoute("projects")}>Open Projects</Button>
                        <Button variant="outline" className="rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10" onClick={() => setRoute("assessments")}>Run Assessment</Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[2rem] shadow-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2"><CalendarDays className="h-5 w-5" /> Today’s plan</CardTitle>
                      <CardDescription>What the platform wants the student to do next.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        "Finish Algebra Skills Check",
                        "Review evidence for Smart City prototype",
                        "Complete 12 adaptive flashcards",
                        "Watch HTML mini-lesson",
                      ].map((task, i) => (
                        <div key={task} className="flex items-center justify-between rounded-2xl border p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold">{i + 1}</div>
                            <span className="font-medium">{task}</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-slate-400" />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </section>

                <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                  <ShellStat title="Mastery" value="78%" note="Overall competency across active pathways" icon={Target} />
                  <ShellStat title="Active Projects" value="3" note="With milestone tracking and rubric feedback" icon={Rocket} />
                  <ShellStat title="Assessments" value="12" note="Completed this month with adaptive tuning" icon={CheckCircle2} />
                  <ShellStat title="AI Signals" value="24" note="Skill-gap and project-support actions generated" icon={Lightbulb} />
                </section>

                <section className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
                  <div className="space-y-4">
                    <div className="text-2xl font-semibold">Subject ecosystems</div>
                    {subjects.map((subject) => (
                      <SubjectRow key={subject.name} {...subject} />
                    ))}
                  </div>

                  <Card className="rounded-[2rem] shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" /> Teacher snapshot</CardTitle>
                      <CardDescription>Standards alignment, rubric generation, and intervention control.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        "Generate standards-aligned rubric",
                        "Assign remediation by mastery band",
                        "Export project portfolio evidence",
                        "Create adaptive retest",
                      ].map((item) => (
                        <div key={item} className="rounded-2xl border p-4 text-sm font-medium">{item}</div>
                      ))}
                    </CardContent>
                  </Card>
                </section>
              </div>
            )}

            {route === "learn" && (
              <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
                <Card className="rounded-[2rem] shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Search className="h-5 w-5" /> Lesson finder</CardTitle>
                    <CardDescription>Search lessons, mini-lessons, and remediation paths.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search subject, lesson, or type" className="rounded-2xl" />
                    <div className="rounded-2xl border p-4 text-sm text-slate-600">AI sequencing assigns direct instruction, worked examples, and review tasks based on assessments and project needs.</div>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  {filteredLessons.map((lesson) => (
                    <Card key={lesson.title} className="rounded-[2rem] shadow-sm">
                      <CardContent className="p-5">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <div className="mb-2 flex flex-wrap gap-2">
                              <Badge className="rounded-full">{lesson.subject}</Badge>
                              <Badge variant="secondary" className="rounded-full">{lesson.type}</Badge>
                              <Badge variant="outline" className="rounded-full">{lesson.time}</Badge>
                            </div>
                            <div className="text-lg font-semibold">{lesson.title}</div>
                          </div>
                          <div className="min-w-44">
                            <div className="mb-2 text-sm font-medium">Mastery {lesson.mastery}%</div>
                            <Progress value={lesson.mastery} className="h-3" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {route === "projects" && (
              <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
                <div className="space-y-4">
                  {projects.map((project) => (
                    <Card key={project.title} className="rounded-[2rem] shadow-sm">
                      <CardContent className="p-5">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <div className="mb-2 flex flex-wrap gap-2">
                              <Badge className="rounded-full">{project.subject}</Badge>
                              <Badge variant="secondary" className="rounded-full">{project.stage}</Badge>
                              <Badge variant="outline" className="rounded-full">Due {project.due}</Badge>
                            </div>
                            <h3 className="text-lg font-semibold">{project.title}</h3>
                            <p className="mt-1 text-sm text-slate-600">AI support is focused on planning, evidence quality, milestone completion, and rubric alignment.</p>
                          </div>
                          <div className="min-w-40">
                            <div className="mb-2 text-sm font-medium">{project.progress}% complete</div>
                            <Progress value={project.progress} className="h-3" />
                          </div>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.aiAssist.map((task) => (
                            <Badge key={task} variant="outline" className="rounded-full">{task}</Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="rounded-[2rem] shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Brain className="h-5 w-5" /> Project assistant</CardTitle>
                    <CardDescription>AI supports projects by structuring milestones, generating rubrics, checking deliverables, and suggesting evidence.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea value={projectIdea} onChange={(e) => setProjectIdea(e.target.value)} className="min-h-[180px] rounded-2xl" />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Button className="rounded-2xl">Generate Milestones</Button>
                      <Button variant="outline" className="rounded-2xl">Build Rubric</Button>
                      <Button variant="outline" className="rounded-2xl">Suggest Sources</Button>
                      <Button variant="outline" className="rounded-2xl">Check Deliverables</Button>
                    </div>
                    <div className="rounded-2xl border p-4 text-sm text-slate-600">Sample AI action: break the project into inquiry, research, prototype, reflection, and presentation checkpoints with standards-aligned evidence requirements.</div>
                  </CardContent>
                </Card>
              </div>
            )}

            {route === "assessments" && (
              <div className="grid gap-4 xl:grid-cols-3">
                {assessments.map((assessment) => (
                  <Card key={assessment.name} className="rounded-[2rem] shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg">{assessment.name}</CardTitle>
                      <CardDescription>{assessment.aiMode}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm"><span>Questions</span><span className="font-medium">{assessment.questions}</span></div>
                      <div className="flex items-center justify-between text-sm"><span>Due</span><span className="font-medium">{assessment.due}</span></div>
                      <div>
                        <div className="mb-2 text-sm font-medium">Recent score {assessment.score}%</div>
                        <Progress value={assessment.score} className="h-3" />
                      </div>
                      <div className="rounded-2xl border p-3 text-sm text-slate-600">AI can adjust difficulty, retest weak concepts, and align questions to project outcomes.</div>
                      <Button className="w-full rounded-2xl">Start Assessment</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {route === "flashcards" && (
              <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
                <Card className="rounded-[2rem] shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Layers3 className="h-5 w-5" /> Study deck controls</CardTitle>
                    <CardDescription>AI-generated flashcards target missed quiz items and project vocabulary.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {flashcards.map((card, idx) => (
                      <button
                        key={card.front}
                        onClick={() => setSelectedCard(idx)}
                        className={`w-full rounded-2xl border p-3 text-left transition ${selectedCard === idx ? "border-slate-900 bg-slate-50" : "bg-white"}`}
                      >
                        <div className="font-medium">{card.front}</div>
                        <div className="text-sm text-slate-500">Tap to study</div>
                      </button>
                    ))}
                  </CardContent>
                </Card>

                <motion.div whileHover={{ y: -2 }}>
                  <Card className="rounded-[2rem] shadow-xl">
                    <CardContent className="flex min-h-[360px] flex-col justify-between p-8">
                      <div>
                        <div className="text-sm uppercase tracking-wide text-slate-500">Front</div>
                        <div className="mt-4 text-3xl font-bold">{activeCard.front}</div>
                      </div>
                      <div className="rounded-3xl border bg-slate-50 p-5">
                        <div className="text-sm uppercase tracking-wide text-slate-500">Back</div>
                        <div className="mt-3 text-lg">{activeCard.back}</div>
                      </div>
                      <div className="flex gap-3">
                        <Button variant="outline" className="rounded-2xl">Need Review</Button>
                        <Button className="rounded-2xl">Know It</Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            )}

            {route === "teacher" && (
              <div className="grid gap-6 xl:grid-cols-3">
                <Card className="rounded-[2rem] shadow-sm">
                  <CardHeader><CardTitle>Teacher tools</CardTitle></CardHeader>
                  <CardContent className="space-y-3 text-sm text-slate-600">
                    <p>Standards mapping</p>
                    <p>Rubric generation</p>
                    <p>Assessment builder</p>
                    <p>Mastery dashboards</p>
                  </CardContent>
                </Card>
                <Card className="rounded-[2rem] shadow-sm">
                  <CardHeader><CardTitle>AI orchestration</CardTitle></CardHeader>
                  <CardContent className="space-y-3 text-sm text-slate-600">
                    <p>Adaptive pathways</p>
                    <p>Project milestone conductor</p>
                    <p>Weak-skill remediation</p>
                    <p>Evidence and rubric checks</p>
                  </CardContent>
                </Card>
                <Card className="rounded-[2rem] shadow-sm">
                  <CardHeader><CardTitle>Student experience</CardTitle></CardHeader>
                  <CardContent className="space-y-3 text-sm text-slate-600">
                    <p>Projects and portfolios</p>
                    <p>Lessons and quizzes</p>
                    <p>Flashcards and reviews</p>
                    <p>Guided next-step engine</p>
                  </CardContent>
                </Card>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
