# OneWebSolv Pali website

Next.js 14 (App Router), Framer Motion, MongoDB (Mongoose).

## Run
1. `npm install`
2. Copy `.env.example` to `.env.local` and set `MONGODB_URI` and `ADMIN_KEY`
3. `npm run seed` (loads the ExPrep LMS product and sample reviews)
4. `npm run dev`, then open http://localhost:3000

Without `MONGODB_URI` the site still runs using the content in `lib/seed-data.mjs`.

## Add or edit a product
    curl -X POST http://localhost:3000/api/products \
      -H "content-type: application/json" -H "x-admin-key: YOUR_ADMIN_KEY" \
      -d @new-product.json

Fields: name, slug, category, tagline, description, longDescription[], features[],
customers[{name,detail}], pricing[{plan,price,period,note,features[],highlight}],
videoUrl (YouTube, Vimeo or .mp4), images[], logo, accent, featured, order.
Put image files in `public/products/<slug>/` and use `/products/<slug>/file.webp`.

## Reviews and messages
Reviews sent from the Clients page are saved with `approved: false`; set `approved: true` in MongoDB to publish.
Contact form messages are saved in the `contactmessages` collection.
