import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { CreateProjectModal } from "@/components/CreateProjectModal";
import { CreateCaseModal } from "@/components/CreateCaseModal";
import { Plus, Search } from "lucide-react";

const Projects = () => {
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);
  const [isCreateCaseOpen, setIsCreateCaseOpen] = useState(false);
  const [filters, setFilters] = useState({
    name: "",
    teamSize: "",
    date: "",
    type: "",
  });

  const getGradient = (color) => {
    const gradients = {
      "from-purple-500 to-indigo-600": "rgb(168, 85, 247) 0%, rgb(79, 70, 229)",
      "from-blue-500 to-cyan-500": "rgb(59, 130, 246) 0%, rgb(34, 211, 238)",
      "from-green-500 to-teal-500": "rgb(34, 197, 94) 0%, rgb(20, 184, 166)",
    };
    return gradients[color] || "rgb(59, 130, 246) 0%, rgb(147, 51, 234)";
  };

  const projects = [
    {
      id: 6,
      name: "Компас профессий",
      category: "Социальный проект",
      description:
        "Проект направлен на помощь студентам в выборе профессионального пути. Решение актуальной проблемы выбора карьеры.",
      photo: "👥",
      creator: "Акимов Вячеслав",
      participants: ["А", "М", "С"],
      color: "from-purple-500 to-indigo-600",
      link: "/projects/6",
    },
    {
      id: 7,
      name: "Цифровые навыки",
      category: "Образовательный проект",
      description:
        "Обучение современным цифровым технологиям и инструментам для работы. Готовим студентов к цифровому будущему.",
      photo: "💻",
      creator: "Петрова Ольга",
      participants: ["П", "О", "К", "Н"],
      color: "from-blue-500 to-cyan-500",
      link: "/projects/7",
    },
    {
      id: 8,
      name: "Инновационный хаб",
      category: "Инновационный центр",
      description:
        "Центр разработки и внедрения инновационных проектов и идей. Место для творчества и реализации.",
      photo: "🚀",
      creator: "Миронов Дмитрий",
      participants: ["М", "Д", "И"],
      color: "from-green-500 to-teal-500",
      link: "/projects/8",
    },
  ];

  return (
    <Layout>
      {/* HEADER */}
      <div className="mb-10 max-w-7xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
          Проекты
        </h1>
        <p className="text-lg text-muted-foreground">
          Откройте все текущие и завершенные проекты
        </p>
      </div>

      {/* MAIN GRID WRAPPER – центрирует всё */}
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-1">

          {/* LEFT SIDEBAR */}
          <div className="lg:col-span-1">
            <div className="space-y-4 sticky top-24">
              <button
                onClick={() => setIsCreateProjectOpen(true)}
                className="w-full bg-success text-success-foreground py-3 px-4 rounded-xl font-semibold hover:shadow-lg hover:bg-green-600 transition-all flex items-center justify-center gap-1"
              >
                <Plus className="w-5 h-5" />
                СОЗДАТЬ
              </button>

              <button
                onClick={() => setIsCreateCaseOpen(true)}
                className="w-full border-2 border-primary text-primary py-3 px-4 rounded-xl font-semibold hover:bg-primary-50 transition-all"
              >
                ДОБАВИТЬ КЕЙС
              </button>

              {/* FILTER PANEL */}
              <div className="bg-white rounded-xl p-6 border border-border space-y-6">
                {/* Название */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-foreground">
                    Название проекта
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Поиск..."
                      value={filters.name}
                      onChange={(e) =>
                        setFilters({ ...filters, name: e.target.value })
                      }
                      className="w-full pl-10 pr-3 py-2 border border-input rounded-lg text-sm bg-white"
                    />
                  </div>
                </div>

                {/* Кол-во */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-foreground">
                    Кол-во человек
                  </label>
                  <div className="flex gap-1 items-center">
                    <input
                      type="number"
                      value={filters.teamSize}
                      onChange={(e) =>
                        setFilters({ ...filters, teamSize: e.target.value })
                      }
                      className="flex-1 px-3 py-2 border border-input rounded-lg text-sm bg-white"
                      placeholder="0"
                    />
                    <span className="text-sm font-bold text-foreground">10</span>
                  </div>
                </div>

                {/* Дата */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-foreground">
                    Дата создания
                  </label>
                  <input
                    type="date"
                    value={filters.date}
                    onChange={(e) =>
                      setFilters({ ...filters, date: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-input rounded-lg text-sm bg-white"
                  />
                </div>

                {/* Тип */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-foreground">
                    Тип проекта
                  </label>
                  <select
                    value={filters.type}
                    onChange={(e) =>
                      setFilters({ ...filters, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-input rounded-lg text-sm bg-white"
                  >
                    <option value="">Выберите тип</option>
                    <option value="social">Социальный</option>
                    <option value="research">Научный</option>
                    <option value="tech">Технический</option>
                  </select>
                </div>

                {/* Чекбоксы */}
                <div className="space-y-3 pt-2">
                  {[
                    { label: "Только мои проекты" },
                    { label: "На модерации" },
                    { label: "Только архивные" },
                    { label: "С вакансиями" },
                  ].map((item, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-input" />
                      <span className="text-sm text-foreground">{item.label}</span>
                    </label>
                  ))}
                </div>

                {/* Кнопка */}
                <button className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-lg font-semibold hover:bg-primary-600 transition-all mt-6">
                  Найти проекты
                </button>
                <p className="text-xs text-muted-foreground text-center font-medium">
                  777 результатов
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT – PROJECT CARDS */}
          <div className="lg:col-span-3">
            <div className="flex flex-col gap-6 max-w-2xl mx-auto w-full">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  to={project.link}
                  className="bg-white rounded-xl shadow-sm border border-border hover:shadow-lg transition-all block"
                >
                  {/* HEADER */}
                  <div
                    className="w-full h-32 flex items-center justify-center text-5xl rounded-t-xl"
                    style={{
                      background: `linear-gradient(135deg, ${getGradient(project.color)})`,
                    }}
                  >
                    {project.photo}
                  </div>

                  {/* CONTENT */}
                  <div className="p-4">
                    <h3 className="font-bold text-sm mb-2 text-foreground group-hover:text-primary">
                      {project.name}
                    </h3>

                    <div className="flex items-center gap-2 mb-2">
                      {project.participants.map((p, i) => (
                        <div
                          key={i}
                          className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-xs font-bold text-primary border-2 border-white"
                        >
                          {p}
                        </div>
                      ))}
                    </div>

                    <p className="text-xs text-muted-foreground mb-2">
                      {project.category}
                    </p>

                    <p className="text-xs text-foreground mb-3 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    <div className="h-px bg-gray-200 my-3"></div>

                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-xs font-bold text-primary">
                        {project.creator.charAt(0)}
                      </div>
                      <p className="text-xs text-foreground">
                        <span className="font-semibold">{project.creator}</span>
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* MODALS */}
      <CreateProjectModal isOpen={isCreateProjectOpen} onClose={() => setIsCreateProjectOpen(false)} />
      <CreateCaseModal isOpen={isCreateCaseOpen} onClose={() => setIsCreateCaseOpen(false)} />
    </Layout>
  );
};

export default Projects;
