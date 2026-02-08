# Как загрузить сайт на GitHub (чтобы потом связать с Netlify)

Пошаговая инструкция: от аккаунта GitHub до загрузки кода. После этого вы сможете подключить репозиторий к Netlify по инструкции в **DEPLOY-NETLIFY.md**.

---

## Часть 1. Подготовка: Git и аккаунт GitHub

### Шаг 1.1. Установить Git (обязательно)

Если при вводе **`git add .`** или любой команды `git` появляется ошибка вроде:
- *«git не является внутренней или внешней командой»*, или  
- *«The term 'git' is not recognized as the name of a cmdlet»* —

значит, **Git не установлен** или не добавлен в PATH. Сделайте следующее:

1. Скачайте установщик: **[git-scm.com/download/win](https://git-scm.com/download/win)** (Windows).
2. Запустите установщик. Можно оставить настройки по умолчанию, нажимайте **Next**.
3. **Важно:** в пункте **Adjusting your PATH environment** выберите **Git from the command line and also from 3rd-party software** — тогда команда `git` будет доступна в терминале.
4. Завершите установку (**Finish**).
5. **Закройте и заново откройте терминал** (или полностью перезапустите Cursor/VS Code), чтобы подхватился `git`.

Проверка: откройте **новый** терминал и введите:
```bash
git --version
```
Должна появиться строка с версией (например, `git version 2.43.0`).

---

### Шаг 1.2. Зарегистрироваться на GitHub

1. Откройте **[github.com](https://github.com)**.
2. Нажмите **Sign up**.
3. Укажите **email**, придумайте **пароль**, введите **username** (логин на GitHub).
4. Подтвердите аккаунт по письму, если GitHub попросит.

---

## Часть 2. Создать репозиторий на GitHub

1. Войдите на **[github.com](https://github.com)** и нажмите **+** в правом верхнем углу → **New repository**.
2. Заполните:
   - **Repository name:** например `global-offshore-elite` или `lerus-training-site` (латиница, без пробелов).
   - **Description:** по желанию, например «Lerus Training Center — сайт».
   - **Public** — оставьте выбранным.
   - **НЕ ставьте** галочки «Add a README», «Add .gitignore», «Choose a license» — репозиторий должен быть пустым.
3. Нажмите **Create repository**.

После создания GitHub покажет страницу с подсказками. **URL репозитория** будет таким:
```text
https://github.com/ВАШ_ЛОГИН/ИМЯ_РЕПОЗИТОРИЯ.git
```
Например: `https://github.com/ivanov/global-offshore-elite.git`. Этот адрес понадобится на следующем шаге.

---

## Часть 3. Загрузить проект с компьютера в репозиторий

Выполняйте команды в **терминале** в папке вашего проекта (например, в Cursor: **Terminal → New Terminal** и перейдите в папку проекта).

### Шаг 3.1. Открыть папку проекта в терминале

В Cursor/VS Code терминал обычно уже открыт в корне проекта. Если нет — перейдите в папку:
```bash
cd c:\Coding\global-offshore-elite-main
```

---

### Шаг 3.2. Инициализировать Git (если проект ещё не под Git)

Проверьте, есть ли уже папка `.git`:
- В проводнике во включённом «Показывать скрытые файлы» посмотрите, есть ли в корне проекта папка **.git**.

Если папки **.git нет**, выполните:
```bash
git init
```
Появится сообщение: `Initialized empty Git repository in ...`

Если папка **.git уже есть** (например, вы клонировали проект) — этот шаг пропустите.

---

### Шаг 3.3. Настроить имя и email для Git (один раз на компьютере)

Git должен знать, от чьего имени делаются коммиты. Подставьте свой email и имя:
```bash
git config --global user.email "ваш-email@example.com"
git config --global user.name "Ваше Имя или Логин GitHub"
```

Пример:
```bash
git config --global user.email "ivanov@gmail.com"
git config --global user.name "Ivan Ivanov"
```

---

### Шаг 3.4. Добавить все файлы и сделать первый коммит

Добавить все файлы в индекс (папка `node_modules` и `dist` не попадут — они в `.gitignore`):
```bash
git add .
```

Проверить, что попало в коммит:
```bash
git status
```
Должны быть перечислены файлы проекта (src, public, package.json, index.html и т.д.), без `node_modules` и `dist`.

Создать коммит:
```bash
git commit -m "Initial commit: Lerus Training Center site"
```

---

### Шаг 3.5. Подключить удалённый репозиторий GitHub

Замените `ВАШ_ЛОГИН` и `ИМЯ_РЕПОЗИТОРИЯ` на свои (как в URL репозитория на GitHub):
```bash
git remote add origin https://github.com/ВАШ_ЛОГИН/ИМЯ_РЕПОЗИТОРИЯ.git
```

Пример:
```bash
git remote add origin https://github.com/ivanov/global-offshore-elite.git
```

Если репозиторий уже был подключён и нужно сменить URL:
```bash
git remote set-url origin https://github.com/ВАШ_ЛОГИН/ИМЯ_РЕПОЗИТОРИЯ.git
```

Проверить:
```bash
git remote -v
```
Должны быть строки с `origin` и вашим URL.

---

### Шаг 3.6. Отправить код на GitHub

Имя ветки по умолчанию может быть `main` или `master`. Сначала проверьте:
```bash
git branch
```

Если ветка называется `master`, а на GitHub ожидается `main`, переименуйте:
```bash
git branch -M main
```

Загрузить код на GitHub:
```bash
git push -u origin main
```

При первом `git push` откроется окно браузера или запрос логина:
- При **HTTPS** GitHub может попросить войти (логин + пароль или **Personal Access Token**).
- Рекомендуется использовать **Personal Access Token** вместо пароля:
  1. GitHub → **Settings** (ваш профиль) → **Developer settings** → **Personal access tokens** → **Tokens (classic)**.
  2. **Generate new token (classic)**.
  3. Отметьте право **repo**.
  4. Скопируйте токен и вставьте его вместо пароля при запросе в терминале или в диалоге входа.

После успешной загрузки в терминале появится что-то вроде:
```text
Enumerating objects: 150, done.
Writing objects: 100% ...
To https://github.com/ВАШ_ЛОГИН/ИМЯ_РЕПОЗИТОРИЯ.git
 * [new branch]      main -> main
```

---

## Часть 4. Проверка

1. Откройте в браузере страницу репозитория:  
   `https://github.com/ВАШ_ЛОГИН/ИМЯ_РЕПОЗИТОРИЯ`
2. Убедитесь, что видны папки и файлы: `src`, `public`, `package.json`, `index.html`, `netlify.toml` и т.д.
3. Нет папок `node_modules` и `dist` — это нормально, они в `.gitignore`.

---

## Часть 5. Дальше: связать с Netlify

Когда репозиторий на GitHub готов:

1. Откройте инструкцию **DEPLOY-NETLIFY.md** в этом же проекте.
2. В разделе «Вариант A: Деплой через сайт Netlify» на шаге «Подключить репозиторий» выберите **Import an existing project** → **GitHub**.
3. Выберите репозиторий **global-offshore-elite** (или как вы его назвали).
4. Netlify подхватит настройки из `netlify.toml` и задеплоит сайт.

В дальнейшем при каждом **git push** в этот репозиторий Netlify будет автоматически пересобирать и обновлять сайт.

---

## Краткая шпаргалка команд (когда всё уже настроено)

При следующих изменениях в проекте:
```bash
cd c:\Coding\global-offshore-elite-main
git add .
git commit -m "Описание изменений"
git push
```

---

## Частые проблемы

**Ошибка при `git add` или при любой команде `git`: «git не является внутренней или внешней командой» / «git is not recognized»**  
— На компьютере не установлен Git или он не добавлен в PATH.  
1. Установите Git: [git-scm.com/download/win](https://git-scm.com/download/win).  
2. При установке выберите **Git from the command line and also from 3rd-party software**.  
3. **Обязательно закройте и снова откройте терминал** (или перезапустите Cursor) и снова выполните `git add .`.

**«fatal: detected dubious ownership in repository»**  
— Папка репозитория принадлежит другому пользователю Windows (или другому SID), и Git из соображений безопасности блокирует команды.  
**Решение:** один раз выполните (подставьте свой путь к проекту, если он другой):
```bash
git config --global --add safe.directory C:/Coding/global-offshore-elite-main
```
После этого снова выполните `git add .`, `git status` и остальные команды.

**«Permission denied» / «Authentication failed»**  
— Используйте Personal Access Token вместо пароля (см. шаг 3.6) или настройте SSH-ключ на GitHub.

**«remote origin already exists»**  
— Репозиторий уже подключён. Чтобы заменить URL:  
`git remote set-url origin https://github.com/ВАШ_ЛОГИН/ИМЯ_РЕПОЗИТОРИЯ.git`

**«failed to push» / «rejected»**  
— На GitHub могли появиться изменения (например, README при создании репозитория). Тогда выполните:  
`git pull origin main --rebase`  
затем снова  
`git push -u origin main`

**В репозитории не видно моих последних файлов**  
— Убедитесь, что сделали `git add .` и `git commit -m "..."`, а затем `git push`.
