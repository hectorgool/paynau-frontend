# PayNau Frontend

A modern payment platform frontend built with Next.js 15, TypeScript, and Material UI, designed to consume a Golang backend API.

## 🚀 Features

- **Next.js 15** with App Router and TypeScript
- **Material UI (MUI)** for consistent UI components
- **Responsive Design** with mobile-first approach
- **API Client** with Axios and interceptors
- **JWT Authentication** handling
- **Global Layout** with navigation header
- **Custom Theme** configuration

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Global layout with MUI theme provider
│   ├── page.tsx            # Home page with feature showcase
│   └── globals.css         # Global styles
├── components/
│   └── Header.tsx          # Responsive navigation header
├── services/
│   └── apiClient.ts        # Axios client with interceptors
├── types/
│   └── api.ts              # TypeScript interfaces for API
└── utils/
    └── theme.ts            # Material UI theme configuration
```

## 🛠️ Setup & Installation

1. **Clone and navigate to the project:**
   ```bash
   cd ~/dev/paynau/paynau-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### API Client

The API client is configured to connect to your Golang backend at `http://localhost:8080`. You can modify this in `src/services/apiClient.ts`:

```typescript
private baseURL = 'http://localhost:8080';
```

### JWT Authentication

The API client automatically:
- Attaches JWT tokens to requests via Authorization header
- Handles token storage in localStorage
- Redirects to login on 401 errors
- Provides methods for token management

### Material UI Theme

Customize the theme in `src/utils/theme.ts` to match your brand colors and typography preferences.

## 📡 API Integration

### Using the API Client

```typescript
import apiClient from '@/services/apiClient';

// GET request
const data = await apiClient.get('/users');

// POST request
const result = await apiClient.post('/users', { name: 'John', email: 'john@example.com' });

// Authentication
apiClient.setToken({ accessToken: 'your-jwt-token' });
const isAuth = apiClient.isAuthenticated();
```

### Error Handling

The API client includes global error handling:
- Network errors are caught and formatted
- 401 errors trigger automatic logout
- All errors are logged to console for debugging

## 🎨 UI Components

The project uses Material UI components with a custom theme:
- Responsive breakpoints (xs, sm, md, lg, xl)
- Custom color palette
- Typography scale
- Component style overrides

## 🔐 Authentication Flow

1. User logs in via your authentication endpoint
2. JWT token is stored in localStorage
3. All subsequent API requests include the token
4. On token expiration (401), user is redirected to login

## 🧪 Testing API Connection

The home page includes a "Test API Connection" button that attempts to connect to your Golang backend at `/health` endpoint. Make sure your backend is running on `http://localhost:8080`.

## 📱 Responsive Design

The application is fully responsive with:
- Mobile-first design approach
- Collapsible navigation menu on mobile
- Flexible grid layouts
- Touch-friendly interactions

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Variables

Create a `.env.local` file for environment-specific configuration:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

## 🛡️ Security Features

- JWT token automatic attachment
- Secure token storage
- Automatic logout on authentication errors
- HTTPS-ready configuration

## 📚 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Follow TypeScript best practices
2. Use Material UI components when possible
3. Maintain responsive design principles
4. Add proper error handling for API calls

## 📄 License

This project is part of the PayNau payment platform.
