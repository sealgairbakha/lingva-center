import type { FormEvent } from 'react'
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  BriefcaseBusiness,
  Check,
  Clock3,
  FileCheck2,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import './App.css'

const translationServices = [
  {
    icon: <FileCheck2 aria-hidden="true" />,
    title: 'Личные документы',
    text: 'Паспорт, удостоверение личности, свидетельства, справки, дипломы и приложения.',
  },
  {
    icon: <BriefcaseBusiness aria-hidden="true" />,
    title: 'Технические документы',
    text: 'Инструкции, спецификации, паспорта оборудования, чертежи и проектная документация.',
  },
  {
    icon: <ShieldCheck aria-hidden="true" />,
    title: 'Авто и имущество',
    text: 'Техпаспорта машин, договоры, доверенности, документы для регистрации и сделок.',
  },
]

const courseFormats = [
  'Разговорный английский для работы и поездок',
  'Индивидуальные онлайн-занятия с Мартой',
  'Подготовка к собеседованию, письмам и деловой переписке',
  'Гибкий график и понятный план прогресса',
]

const languages = ['английский', 'русский', 'казахский', 'китайский', 'узбекский', 'и другие языки']

const steps = [
  'Вы отправляете фото или скан документа',
  'Мы уточняем язык, сроки и формат заверения',
  'Переводчик готовит и вычитывает текст',
  'Вы получаете готовый перевод онлайн или в офисе',
]

const packages = [
  {
    name: 'Документы',
    price: 'от 2 500 ₸',
    caption: 'Для личных документов',
    items: ['Паспорт и удостоверение', 'Свидетельства и справки', 'Быстрая оценка по фото'],
  },
  {
    name: 'Технический',
    price: 'по объему',
    caption: 'Для компаний и специалистов',
    items: ['Терминология отрасли', 'Сохранение структуры', 'Работа с PDF, Word и сканами'],
  },
  {
    name: 'English online',
    price: 'по расписанию',
    caption: 'Курсы английского с Мартой',
    items: ['Индивидуальная программа', 'Практика речи', 'Домашние задания и обратная связь'],
  },
]

function App() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const lines = [
      `Имя: ${data.get('name') || ''}`,
      `Телефон или WhatsApp: ${data.get('phone') || ''}`,
      `Услуга: ${data.get('service') || ''}`,
      `Язык перевода: ${data.get('language') || ''}`,
      `Комментарий: ${data.get('message') || ''}`,
    ]
    const subject = encodeURIComponent('Заявка с сайта Lingva Center')
    const body = encodeURIComponent(lines.join('\n'))
    window.location.href = `mailto:info@lingva.kz?subject=${subject}&body=${body}`
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Lingva Center">
          <span className="brand-mark">L</span>
          <span>
            <strong>Lingva Center</strong>
            <small>переводы и английский</small>
          </span>
        </a>
        <nav aria-label="Основная навигация">
          <a href="#services">Услуги</a>
          <a href="#courses">Курсы</a>
          <a href="#prices">Цены</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <a className="header-action" href="tel:+77000000000" aria-label="Позвонить">
          <Phone aria-hidden="true" />
        </a>
      </header>

      <section className="hero-section" id="top">
        <img
          className="hero-image"
          src="/images/lingva-hero.png"
          alt="Рабочий стол переводческого центра Lingva Center с документами и онлайн-занятием"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">
            <Languages aria-hidden="true" />
            Казахстан · переводы · English online
          </p>
          <h1>Lingva Center</h1>
          <p className="hero-lead">
            Переводим личные, технические и автомобильные документы. Помогаем
            компаниям, студентам и семьям готовить документы на английском,
            русском, казахском, китайском, узбекском и других языках.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#contacts">
              <MessageCircle aria-hidden="true" />
              Оставить заявку
            </a>
            <a className="secondary-button" href="#services">
              Смотреть услуги
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Преимущества">
        <div>
          <strong>Языки</strong>
          <span>англ, рус, каз, китайский, узбекский</span>
        </div>
        <div>
          <strong>Точность</strong>
          <span>термины, имена и данные вычитываются</span>
        </div>
        <div>
          <strong>Онлайн</strong>
          <span>оценка по фото и дистанционные занятия</span>
        </div>
      </section>

      <section className="section" id="services">
        <div className="section-heading">
          <p className="eyebrow">Переводческое бюро</p>
          <h2>Переводы для документов, бизнеса и техники</h2>
          <p>
            Lingva Center берется за тексты, где важны аккуратность,
            терминология и правильное оформление.
          </p>
        </div>
        <div className="service-grid">
          {translationServices.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="icon-box">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
        <div className="language-band" aria-label="Языки перевода">
          {languages.map((language) => (
            <span key={language}>{language}</span>
          ))}
        </div>
      </section>

      <section className="split-section" id="courses">
        <div className="split-copy">
          <p className="eyebrow">
            <GraduationCap aria-hidden="true" />
            Онлайн-курсы
          </p>
          <h2>Английский язык с Мартой</h2>
          <p>
            Учредитель Lingva Center Марта ведет онлайн-занятия по английскому
            языку: от уверенной разговорной практики до рабочих задач и
            подготовки к важным встречам.
          </p>
          <ul className="check-list">
            {courseFormats.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="course-panel" aria-label="Формат занятий">
          <div className="panel-top">
            <BookOpenCheck aria-hidden="true" />
            <span>English online</span>
          </div>
          <strong>1:1</strong>
          <p>индивидуальные занятия с фокусом на вашу цель</p>
          <div className="panel-row">
            <Clock3 aria-hidden="true" />
            <span>гибкое расписание</span>
          </div>
          <div className="panel-row">
            <Award aria-hidden="true" />
            <span>практика речи и обратная связь</span>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="section-heading compact">
          <p className="eyebrow">Как мы работаем</p>
          <h2>Понятный процесс от заявки до готового перевода</h2>
        </div>
        <div className="steps">
          {steps.map((step, index) => (
            <div className="step" key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="prices">
        <div className="section-heading">
          <p className="eyebrow">Стоимость</p>
          <h2>Пакеты для частных клиентов и компаний</h2>
          <p>
            Финальную цену уточняем после просмотра документа: важны язык,
            объем, формат файла и срок.
          </p>
        </div>
        <div className="price-grid">
          {packages.map((item) => (
            <article className="price-card" key={item.name}>
              <p>{item.caption}</p>
              <h3>{item.name}</h3>
              <strong>{item.price}</strong>
              <ul>
                {item.items.map((feature) => (
                  <li key={feature}>
                    <Check aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contacts">
        <div className="contact-copy">
          <p className="eyebrow">
            <Sparkles aria-hidden="true" />
            Связаться
          </p>
          <h2>Отправьте документ на оценку</h2>
          <p>
            Укажите, какой перевод нужен, желаемый срок и удобный способ связи.
            Для точной оценки можно приложить фото или скан уже в мессенджере.
          </p>
          <div className="contact-links">
            <a href="tel:+77000000000">
              <Phone aria-hidden="true" />
              +7 700 000 00 00
            </a>
            <a href="mailto:info@lingva.kz">
              <Mail aria-hidden="true" />
              info@lingva.kz
            </a>
            <span>
              <MapPin aria-hidden="true" />
              Казахстан
            </span>
          </div>
        </div>
        <form className="lead-form" onSubmit={handleSubmit}>
          <label>
            Имя
            <input type="text" name="name" placeholder="Как к вам обращаться" />
          </label>
          <label>
            Телефон или WhatsApp
            <input type="tel" name="phone" placeholder="+7 ..." />
          </label>
          <label>
            Что нужно сделать
            <select name="service" defaultValue="">
              <option value="" disabled>
                Выберите услугу
              </option>
              <option>Перевод личного документа</option>
              <option>Технический перевод</option>
              <option>Документы на автомобиль</option>
              <option>Онлайн-курс английского</option>
            </select>
          </label>
          <label>
            Язык перевода
            <select name="language" defaultValue="">
              <option value="" disabled>
                Выберите язык
              </option>
              <option>Английский</option>
              <option>Русский</option>
              <option>Казахский</option>
              <option>Китайский</option>
              <option>Узбекский</option>
              <option>Другой язык</option>
            </select>
          </label>
          <label>
            Комментарий
            <textarea name="message" placeholder="Язык, срок, объем, детали" />
          </label>
          <button type="submit">
            Отправить заявку
            <ArrowRight aria-hidden="true" />
          </button>
        </form>
      </section>

      <footer>
        <span>Lingva Center</span>
        <span>Переводы документов и английский онлайн</span>
      </footer>
    </main>
  )
}

export default App
