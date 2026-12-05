# Agent Relay

Продолжайте работу в Codex, пока Gemini выполняет отдельную задачу, или свяжите чаты Codex и Antigravity Desktop напрямую. Agent Relay работает на Windows 10/11 x64.

**[Скачать для Windows](https://github.com/korzhy/agent-relay-downloads/releases/latest/download/AgentRelaySetup-x64.exe)** · [Быстрый старт](docs/guide.ru.md) · [Витрина](https://korzhy.github.io/agentrelay/ru/) · [English](README.md)

## Что можно сделать

- **Поручить задачу в фоне.** Gemini выполняет отдельную правку, а исходный чат Codex может забрать отчёт и проверить изменения. Нужны Codex CLI и вход в аккаунт `agy` с подходящей подпиской Pro или Ultra. [Попробовать первую задачу](docs/guide.ru.md#настройка-и-первая-задача).
- **Связать два чата.** Обменивайтесь сообщениями между Codex и Antigravity Desktop с подтверждением по истории чата получателя. Нужны Codex CLI и открытый Antigravity Desktop. [Настроить связь чатов](docs/guide.ru.md#связь-codex-и-antigravity-desktop).

![Отчёт Gemini готов к проверке в Codex](images/report-ready.ru.png)

## Установка и данные

- Установка для текущего пользователя Windows, .NET 8 в комплекте. Установщик без цифровой подписи, поэтому SmartScreen может показать предупреждение. [Проверить SHA-256](docs/guide.ru.md#проверка-установщика) · [История версий](https://github.com/korzhy/agent-relay-downloads/releases).
- Для фонового запуска требуется доверие к папке проекта. Relay хранит материалы задач и диагностику локально. Запросы, прочитанные `agy` файлы и сообщения из связанных чатов могут обрабатываться провайдерами моделей. [Подробнее о данных и диагностике](docs/guide.ru.md#границы-данных-и-диагностика).
