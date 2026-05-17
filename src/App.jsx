import React, { useState } from 'react';
// Импортируем только те компоненты, которые реально используются в коде
import { Navbar, Nav, Container, Row, Col, Button, Modal, Card } from 'react-bootstrap';

function App() {
  // Состояние для открытия/закрытия модального окна авторизации
  const [showModal, setShowModal] = useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  // Тестовый массив данных для карточек преимуществ (чтобы map работал без ошибок)
  const features = [
    { id: 1, title: "Модуль 1", text: "Автоматическое распределение нагрузок узлов." },
    { id: 2, title: "Модуль 2", text: "Мониторинг параметров сети в реальном времени." },
    { id: 3, title: "Модуль 3", text: "Конфигурация IP-адресов и масок подсетей." },
    { id: 4, title: "Модуль 4", text: "Контроль статуса питания рабочих станций." }
  ];

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      
      {/* 1. НАВИГАЦИОННАЯ ПАНЕЛЬ (React-Bootstrap) */}
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand href="#home">DevNetwork</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Главная</Nav.Link>
              <Nav.Link href="#features">Услуги</Nav.Link>
              <Nav.Link href="#about">О нас</Nav.Link>
            </Nav>
            <Button variant="outline-light" onClick={handleShow}>
              Войти в кабинет
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ОСНОВНОЙ КОНТЕНТ ПРИЛОЖЕНИЯ */}
      <main className="flex-grow-1">
        
        {/* 2. МАКЕТ СЕТКИ LANDING PAGE (Стандартные классы Bootstrap через className) */}
        <Container className="bg-white p-5 rounded shadow-sm mb-5">
          <Row className="align-items-center">
            {/* Левая колонка: на больших экранах занимает 50% (lg-6), на мобильных — всю ширину (12) */}
            <Col xs={12} lg={6} className="text-center text-lg-start mb-4 mb-lg-0">
              <h1 className="display-4 fw-bold text-primary">Мониторинг сети нового поколения</h1>
              <p className="lead text-muted">
                Управляйте инфраструктурой, отслеживайте статус рабочих станций и распределяйте 
                ресурсы в режиме реального времени с интеграцией Bootstrap 5.
              </p>
              <Button variant="primary" size="lg" className="mt-3" onClick={handleShow}>
                Начать работу
              </Button>
            </Col>
            
            {/* Правая колонка: Иллюстрация / Заглушка */}
            <Col xs={12} lg={6} className="text-center">
              <img 
                src="https://via.placeholder.com/500x300/0d6efd/ffffff?text=Network+Dashboard" 
                alt="Интерфейс системы" 
                className="img-fluid rounded shadow"
              />
            </Col>
          </Row>
        </Container>

        {/* 3. АДАТИВНАЯ СЕТКА КАРТОЧЕК (Контрольный вопрос №1: 3 в ряд на md, 4 в ряд на lg) */}
        <Container className="mb-5">
          <h3 className="mb-4 text-center fw-bold">Преимущества платформы</h3>
          <Row>
            {/* Безопасный перебор массива с проверкой его существования */}
            {features && features.map((item) => (
              <Col key={item.id} xs={12} md={4} lg={3} className="mb-4">
                <Card className="h-100 text-center shadow-sm">
                  <Card.Body>
                    <Card.Title className="text-primary fw-bold">{item.title}</Card.Title>
                    <Card.Text className="text-muted">{item.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </main>

      {/* 4. ИНТЕРАКТИВНОЕ МОДАЛЬНОЕ ОКНО (React-Bootstrap) */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Авторизация в системе</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-3">
              <label className="form-label">Имя пользователя / Email</label>
              <input type="email" className="form-control" placeholder="admin@network.kz" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Пароль</label>
              <input type="password" className="form-control" required />
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Отмена
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Войти
          </Button>
        </Modal.Footer>
      </Modal>

      {/* ПОДВАЛ (FOOTER) */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <Container>
          <small>&copy; 2026 Лабораторная работа. Все права защищены.</small>
        </Container>
      </footer>

    </div>
  );
}

export default App;