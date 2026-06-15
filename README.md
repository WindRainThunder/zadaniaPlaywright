## Instalacja

```bash
# 1. Wejdź do głównego katalogu projektu
cd user-management-tests

# 2. Zainstaluj zależności
npm install

# 3. Zainstaluj przeglądarki Playwright (jednorazowo)
npx playwright install
```

## Konfiguracja środowiska

Skopiuj plik `.env.example` do tej samej lokalizacji z nazwą `.env`:

```bash
cp .env.example .env
```

Uzupełnij poniższe zmienne w `.env`:

```env
BASE_URL=adres strony z maila
TEST_USER=login użytkownika z maila
TEST_PASS=hasło użytkownika z maila
```

## Uruchomienie testów

```bash
# Wszystkie testy
npm test

# Testy z UI (headed)
npx playwright test --headed
```

## Zawartość
- `utils/createUniqueUser.ts` – generator danych użytkownika
- `pages\LoginPage.ts` - logowanie na potrzeby testów
- `pages\UserCreatePage.ts` - tworzenie użytkownika na potrzeby testów
- `pages\UserManagementPage.ts` - obsługa głównego ekranu
- `tests\e2e\login.spec.ts` - testy logowania
- `tests\e2e\userManagement.spec.ts` - testy głównego ekranu