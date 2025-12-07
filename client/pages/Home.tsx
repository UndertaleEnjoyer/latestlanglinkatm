import Layout from "@/components/Layout";

const Home = () => {
  return (
    <Layout>
      <section className="w-full py-24">
        <div className="text-center max-w-screen-2xl mx-auto px-10">
          <h1 className="text-7xl font-extrabold leading-tight text-gray-900 mb-10">
            Цифровая среда для проектной<br />деятельности СурГУ
          </h1>

          <p className="text-2xl text-gray-600 mb-20">
            АИС “Projects SurGU” — платформа, где учебные проекты становятся реальными кейсами
          </p>

          <div className="w-full flex justify-center">
            <div className="flex items-end gap-4 w-full max-w-screen-2xl justify-center p-4">
              <img
                src="/images/1.png"
                className="rounded-3xl w-[620px] h-[460px] object-cover"
              />
              <img
                src="/images/2.png"
                className="rounded-3xl w-[5400px] h-[345px] object-cover"
              />
              <img
                src="/images/3.png"
                className="rounded-3xl w-[620px] h-[460px] object-cover"
              />
            </div>
          </div>

          <div className="flex justify-center gap-12 flex-wrap mt-16">
            <button className="px-24 py-6 bg-blue-700 hover:bg-blue-800 text-white rounded-full text-2xl font-semibold transition">
              Начать проект
            </button>

            <button className="px-24 py-6 border border-gray-400 rounded-full text-2xl text-gray-800 hover:bg-gray-100 transition font-semibold">
              Возможности платформы
            </button>
          </div>
        </div>
      </section>

      <section className="py-32 text-center max-w-screen-2xl mx-auto px-10">
        <h2 className="text-6xl font-extrabold text-gray-900">
          Для кого эта платформа
        </h2>
      </section>

      <section className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 py-10 px-10">
        <div className="bg-white rounded-3xl p-14 shadow-sm border">
          <h3 className="text-5xl font-extrabold text-gray-900 mb-6">[01] Студентам</h3>

          <p className="text-gray-600 text-2xl mb-10">
            Создавайте проекты, которые выглядят как реальные кейсы:
          </p>

          <p className="text-gray-500 leading-relaxed text-xl mb-10">
            Единая рабочая среда, понятные роли, задачи и сроки, плюс удобная публичная страница.
          </p>

          <img src="/images/4.png" className="rounded-3xl w-full" />
        </div>

        <div className="bg-orange-500 text-white rounded-3xl p-14 shadow-sm">
          <h4 className="font-semibold mb-8 text-3xl">Что станет доступно:</h4>

          <ul className="space-y-5 text-2xl leading-relaxed">
            <li>◆ Публичные страницы проектов</li>
            <li>◆ Трекинг задач, дедлайнов и ролей</li>
            <li>◆ Электронные сертификаты и дипломы</li>
            <li>◆ Командная работа как в реальном проекте</li>
            <li>◆ Бронирование помещений и оборудования</li>
            <li>◆ Конкурсы и инвестиции</li>
          </ul>

          <button className="mt-12 px-10 py-4 border border-white rounded-full text-white hover:bg-white hover:text-orange-600 transition text-2xl">
            Начать проект →
          </button>
        </div>
      </section>

      <section className="max-w-screen-2xl mx-auto bg-blue-600 text-white rounded-3xl p-20 shadow-sm my-28 px-10">
        <h3 className="text-5xl font-extrabold mb-10">[02] Наставникам и преподавателям</h3>

        <p className="text-2xl mb-8">
          Управляйте проектами без хаоса
        </p>

        <ol className="list-decimal list-inside mb-16 space-y-2 text-xl">
          <li>Система отображает прогресс и роли</li>
          <li>Прозрачные и удобные процессы</li>
        </ol>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-xl leading-relaxed">
          <ul className="space-y-4">
            <li>◆ Прозрачность процессов</li>
            <li>◆ Автогенерация сертификатов</li>
            <li>◆ Единая база проектов</li>
            <li>◆ Управление задачами</li>
          </ul>

          <ul className="space-y-4">
            <li>◆ Меньше ручной нагрузки</li>
            <li>◆ Доступ к реальным кейсам</li>
            <li>◆ Управление сроками</li>
            <li>◆ Просмотр прогресса и материалов</li>
          </ul>
        </div>

        <button className="mt-14 px-10 py-4 border border-white rounded-full text-white hover:bg-white hover:text-blue-600 transition text-2xl">
          Узнать подробнее →
        </button>
      </section>

      <section className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 px-10 mb-32">
        <div className="bg-gray-900 text-white rounded-3xl p-14">
          <h3 className="text-5xl font-extrabold mb-6">[03] Компаниям</h3>

          <p className="mb-8 text-2xl text-gray-300">
            А также организациям и представителям бизнеса
          </p>

          <p className="text-gray-400 leading-relaxed text-xl mb-10">
            Запускайте реальные задачи для студентов напрямую через платформу.
          </p>

          <ul className="text-xl space-y-5 leading-relaxed">
            <li>◆ Участие без бюрократии</li>
            <li>◆ Повышение узнаваемости</li>
            <li>◆ Кадровый резерв</li>
            <li>◆ Новые решения</li>
          </ul>

          <button className="mt-12 px-10 py-4 border border-white rounded-full text-2xl hover:bg-white hover:text-gray-900 transition">
            Разместить кейс →
          </button>
        </div>

        <div className="bg-white text-gray-900 rounded-3xl p-14 border shadow-sm">
          <h3 className="text-5xl font-extrabold mb-6">[04] Университетам и партнёрам</h3>

          <p className="text-gray-500 leading-relaxed text-xl mb-10">
            Масштабируйте современную модель проектного обучения
          </p>

          <ul className="text-xl space-y-5 leading-relaxed">
            <li>◆ Рабочая экосистема</li>
            <li>◆ Статистика и прозрачность</li>
            <li>◆ AI-модули</li>
            <li>◆ Готовая модель для тиражирования</li>
          </ul>

          <button className="mt-12 px-10 py-4 border border-gray-800 rounded-full hover:bg-gray-100 transition text-2xl">
            Узнать возможности →
          </button>
        </div>
      </section>

      <section className="max-w-screen-2xl mx-auto px-10 mb-32">
        <h2 className="text-6xl font-extrabold text-center mb-20 text-gray-900">
          О платформе
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          <div>
            <h3 className="text-5xl font-extrabold mb-6 text-gray-900">АИС «Projects SurGU»</h3>

            <p className="text-gray-600 leading-relaxed text-xl mb-10">
              Часть цифровой среды университета…
            </p>

            <img src="/images/6.png" className="rounded-3xl w-full mb-10" />
            <img src="/images/7.png" className="rounded-3xl w-full" />
          </div>

          <div>
            <img src="/images/8.png" className="rounded-3xl w-full mb-10" />
            <p className="text-gray-600 leading-relaxed text-xl">
              Основа современного проектного обучения…
            </p>
          </div>
        </div>

        <div className="flex justify-center mt-16">
          <button className="px-16 py-5 bg-blue-700 hover:bg-blue-800 text-white rounded-full text-2xl">
            Оставить заявку
          </button>
        </div>
      </section>

      <footer className="border-t py-16 text-gray-600">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-14 px-10">
          <div>
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" className="w-16" />
              <p className="font-semibold text-2xl text-gray-900">СурГУ</p>
            </div>

            <button className="mt-8 px-10 py-4 bg-blue-700 text-white rounded-full hover:bg-blue-800 text-xl">
              Оставить заявку
            </button>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900 text-xl">Навигация</h4>
            <p className="mb-2 hover:text-gray-800 cursor-pointer text-lg">Для кого эта платформа</p>
            <p className="hover:text-gray-800 cursor-pointer text-lg">О платформе</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900 text-xl">Контакты</h4>
            <p className="text-lg">Россия, г. Сургут</p>
            <p className="text-lg">+7 (495) 444-44-44</p>
          </div>
        </div>
      </footer>
    </Layout>
  );
};

export default Home;
