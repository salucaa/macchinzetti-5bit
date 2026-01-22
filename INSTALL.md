# Installazione e Configurazione

Guida per configurare e avviare il progetto **Macchinzetti** in locale.

---

## Prerequisiti

Prima di iniziare, assicurati di avere installato:

- **Node.js** (versione 18 o superiore)
- **npm** (incluso con Node.js)
- **Git**

### Installazione su Windows

1. **Node.js**: Scarica l'installer da [nodejs.org](https://nodejs.org/) e segui la procedura guidata. npm viene installato automaticamente.

2. **Git**: Scarica l'installer da [git-scm.com](https://git-scm.com/download/win) e segui la procedura guidata.

### Installazione su Linux (Debian/Ubuntu)

```bash
# Aggiorna i pacchetti
sudo apt update

# Installa Node.js e npm
sudo apt install nodejs npm

# Oppure usa NodeSource per versioni più recenti
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Installa Git
sudo apt install git
```

### Installazione su Linux (Fedora/RHEL)

```bash
# Installa Node.js e npm
sudo dnf install nodejs npm

# Installa Git
sudo dnf install git
```

### Installazione su Linux (Arch)

```bash
# Installa Node.js (npm incluso) e Git
sudo pacman -S nodejs npm git
```

### Verifica installazione

Per verificare che tutto sia installato correttamente:

```bash
node -v
npm -v
git --version
```

---

## Installazione

### 1. Clona il repository

```bash
git clone git@gitlab.com:sa.luca/macchinzetti-5bit.git
cd macchinzetti-5bit
```

### 2. Installa le dipendenze

```bash
npm install
```

Questo comando installerà tutte le dipendenze necessarie definite nel `package.json`, tra cui:
- **React** e **React DOM** - libreria UI
- **React Router DOM** - gestione delle rotte
- **Vite** - bundler e dev server

---

## Avvio del progetto

### Modalità sviluppo

Per avviare il server di sviluppo con hot-reload:

```bash
npm run dev
```

Il sito sarà disponibile all'indirizzo:
```
http://localhost:5173
```

Il server si aggiorna automaticamente quando modifichi i file.

### Build di produzione

Per creare una build ottimizzata per la produzione:

```bash
npm run build
```

I file compilati verranno generati nella cartella `dist/`.

### Anteprima della build

Per visualizzare la build di produzione in locale:

```bash
npm run preview
```

---

## Comandi disponibili

| Comando | Descrizione |
|---------|-------------|
| `npm run dev` | Avvia il server di sviluppo |
| `npm run build` | Crea la build di produzione |
| `npm run preview` | Anteprima della build di produzione |
| `npm run lint` | Esegue il linter ESLint sul codice |

---

## Risoluzione problemi

### Errore "node_modules not found"
Esegui `npm install` per installare le dipendenze.

### La porta 5173 è già in uso
Vite utilizzerà automaticamente la porta successiva disponibile (es. 5174).

### Errori di permessi su Windows
Esegui il terminale come amministratore.

### Errori di dipendenze
Prova a eliminare `node_modules` e `package-lock.json`, poi esegui di nuovo `npm install`:

**Linux/macOS:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Windows (PowerShell):**
```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
```

**Windows (CMD):**
```cmd
rmdir /s /q node_modules
del package-lock.json
npm install
```

### Errore "Could not find index.html" o pagina bianca
Vite richiede un file `index.html` nella root del progetto. Verifica che esista:

```bash
# Linux/macOS
ls index.html

# Windows
dir index.html
```

Se il file non esiste, crealo con questo contenuto minimo:

```html
<!doctype html>
<html lang="it">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>School4Life</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Assicurati che il file `src/main.jsx` esista e punti al componente `App`.

---

## Tecnologie utilizzate

- **[React](https://react.dev/)** - Libreria JavaScript per interfacce utente
- **[Vite](https://vitejs.dev/)** - Build tool veloce per progetti web moderni
- **[React Router](https://reactrouter.com/)** - Routing per applicazioni React
