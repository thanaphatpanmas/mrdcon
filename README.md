# MRDCON (Medical Record Design Control)

[![Status: Development](https://img.shields.io/badge/Status-Development-yellow)]()
[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-red.svg)](LICENSE)
[![Platform: Web](https://img.shields.io/badge/Platform-Web-blue)]()
[![Version](https://img.shields.io/github/v/release/ARTTTT-TTTT/mrdcon)](https://github.com/ARTTTT-TTTT/mrdcon/releases)

> A web-based platform for designing and managing standardized medical record documents for clinical quality and compliance.

---

## ✨ Root Workspace ✨

เพื่อความสะดวกและรวดเร็ว ให้รันคำสั่งติดตั้ง dependencies ที่ **root** ของโปรเจกต์ก่อน

```bash
pnpm install
```

#### 🐳 Docker Compose Up 🐳

```bash
docker compose up -d
```

---

## 🛠️ Tech Stack

| Technology | Icon                                                                                                              |
| ---------- | ----------------------------------------------------------------------------------------------------------------- |
| TypeScript | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) |
| Python     | ![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)             |
| Next.js    | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)          |
| FastAPI    | ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)          |
| PostgreSQL | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white) |

---

## ⚠️ License Notice

This project is **proprietary software** and **not open source**.  
All rights are reserved by the copyright holder.

You **may not** copy, modify, distribute, or use this software without explicit permission from the owner.

---

## 📚 Pre-Commit 📚

- please read commitlint.config.js

---

## 🌿 Branch Workflow

- ทุกฟีเจอร์ใหม่ ให้แตก branch จาก `dev` โดยใช้รูปแบบ:

**🌿 Feature Branch**

```bash
feature/<module>/<task-name>
```

**🛠️ Fix Branch**

```bash
fix/<module>/<description>
```

**🚑 Hotfix Branch**

```bash
hotfix/<module>/<critical-issue>
```

**🔄 Refactor Branch**

```bash
refactor/<module>/<description>
```

**⚙️ CI Branch**

```bash
ci/<system>/<task>
```
