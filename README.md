# ShopHub - E-Commerce Platform

A complete Shopify-like e-commerce website built with Next.js 15, MongoDB, and TypeScript.

## Features

- **Product Management**: Browse products with search and filtering
- **Shopping Cart**: Persistent cart with Zustand state management
- **User Authentication**: JWT-based auth with secure password hashing
- **Checkout Flow**: Complete checkout process with order creation
- **Admin Dashboard**: Full CRUD operations for products (admin only)
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Dark Theme**: Vercel-inspired dark aesthetic

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with bcryptjs
- **State Management**: Zustand for cart state
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account or local MongoDB instance

### Installation

1. Clone the repository
2. Install dependencies:

\`\`\`bash
npm install
\`\`\`

3. Create a \`.env.local\` file in the root directory:

\`\`\`env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
\`\`\`

4. Seed the database with sample products:

\`\`\`bash
npx tsx scripts/seed-products.ts
\`\`\`

5. Run the development server:

\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

\`\`\`
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── products/     # Product endpoints
│   │   ├── orders/       # Order endpoints
│   │   └── admin/        # Admin endpoints
│   ├── admin/            # Admin dashboard
│   ├── cart/             # Shopping cart page
│   ├── checkout/         # Checkout page
│   ├── login/            # Login page
│   ├── register/         # Registration page
│   ├── shop/             # Product listing page
│   └── product/[slug]/   # Product detail page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── admin/            # Admin-specific components
├── lib/                   # Utility functions
│   ├── mongodb.ts        # Database connection
│   ├── auth.ts           # Authentication utilities
│   └── cart-store.ts     # Cart state management
├── models/                # Mongoose models
│   ├── User.ts
│   ├── Product.ts
│   └── Order.ts
├── hooks/                 # Custom React hooks
│   └── use-auth.ts       # Authentication hook
├── scripts/               # Database scripts
│   └── seed-products.ts  # Seed sample products
└── middleware.ts          # Next.js middleware for route protection
\`\`\`

## API Endpoints

### Authentication
- \`POST /api/auth/register\` - Register new user
- \`POST /api/auth/login\` - Login user
- \`POST /api/auth/logout\` - Logout user
- \`GET /api/auth/me\` - Get current user

### Products
- \`GET /api/products\` - Get all products (with search/filter)
- \`GET /api/products/[slug]\` - Get single product

### Orders
- \`POST /api/orders\` - Create new order
- \`GET /api/orders\` - Get user's orders

### Admin (Protected)
- \`POST /api/admin/products\` - Create product
- \`PUT /api/admin/products/[id]\` - Update product
- \`DELETE /api/admin/products/[id]\` - Delete product

## Creating an Admin User

To create an admin user, you'll need to manually update a user in MongoDB:

1. Register a new user through the UI
2. In MongoDB, find the user and set \`isAdmin: true\`

Or use MongoDB shell:

\`\`\`javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { isAdmin: true } }
)
\`\`\`

## Environment Variables

- \`MONGODB_URI\` - MongoDB connection string
- \`JWT_SECRET\` - Secret key for JWT token generation

## Deployment

This project is ready to deploy on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Future Enhancements

- Stripe payment integration
- Order history page
- Product reviews and ratings
- Email notifications
- Advanced filtering and sorting
- Wishlist functionality
- Product variants (sizes, colors)

## License

MIT
\`\`\`
