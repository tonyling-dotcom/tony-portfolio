# Portfolio Customization Guide

Welcome to your new portfolio website! This guide will help you customize it with your personal information.

## 🚀 Getting Started

1. **Run the development server:**
   ```bash
   npm run dev
   ```
   Then open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Customization Steps

### 1. Add Your Profile Photo

**From LinkedIn:**
1. Go to your LinkedIn profile: https://www.linkedin.com/in/tony-ling-577b3a6/
2. Click on your profile picture
3. Right-click and "Save image as..."
4. Save it as `profile.jpg` in the `public` folder
5. The image will automatically appear on your portfolio

**Update the image reference:**
In `app/page.tsx`, change line 65:
```typescript
src="/profile-placeholder.svg"  // Change this to
src="/profile.jpg"              // This
```

### 2. Update Personal Information

Edit `app/page.tsx` to customize:

**Name and Title** (around line 26-30):
```typescript
<h1>Your Name</h1>
<p>Your Title/Role</p>
```

**About Section** (around line 82-91):
- Update the description to match your background
- Add your personal philosophy and approach

**Email Address** (lines 58, 203):
- Replace `contact@tonyling.com` with your actual email

**GitHub Link** (lines 55, 219):
- Replace `https://github.com` with your actual GitHub profile URL

### 3. Update Experience Section (line 134-165)

Replace the placeholder experience with your actual work history:
```typescript
<div className="border-l-4 border-slate-900 dark:border-white pl-6 py-2">
  <h3>Your Job Title</h3>
  <p>Company Name</p>
  <span>Start Date - End Date</span>
  <p>Description of your role and achievements</p>
</div>
```

### 4. Update Skills Section (line 97-129)

Modify the skills lists to match your expertise:
- Design skills
- Development skills
- Tools you use

### 5. Add Your Projects (line 169-193)

Replace the placeholder projects with your actual work:

1. Add project screenshots to the `public` folder
2. Update each project card with:
   - Project title
   - Description
   - Technologies used
   - Link to live project or case study

Example:
```typescript
<div className="p-6">
  <h3>Your Project Name</h3>
  <p>Project description</p>
  <div className="flex flex-wrap gap-2 mb-4">
    <span>Technology 1</span>
    <span>Technology 2</span>
  </div>
  <a href="project-link">View Project</a>
</div>
```

### 6. Update Metadata (app/layout.tsx)

The page title and description are already set, but you can customize them further:
```typescript
export const metadata: Metadata = {
  title: "Your Name - Your Title",
  description: "Your custom description",
};
```

## 🎨 Design Customization

### Colors
The portfolio uses Tailwind CSS with a slate color palette. To change colors, update the class names in `app/page.tsx`:
- `slate-*` → Change to `blue-*`, `indigo-*`, `purple-*`, etc.

### Fonts
Currently using Geist Sans and Geist Mono. To change:
1. Edit `app/layout.tsx`
2. Import different Google Fonts
3. Update the font variables

## 📱 Features Included

✅ Fully responsive design (mobile, tablet, desktop)
✅ Dark mode support (automatic based on system preference)
✅ Smooth scroll navigation
✅ Modern gradient backgrounds
✅ Hover effects and transitions
✅ SEO-friendly metadata
✅ Professional layout with clear sections

## 🌐 Deploy Your Portfolio

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

### Other Platforms
- **Netlify**: Connect your GitHub repo
- **GitHub Pages**: Use `next export` for static export
- **Your own server**: Run `npm run build` then `npm start`

## 💡 Tips

1. **Keep it updated**: Regularly add new projects and update your experience
2. **Quality over quantity**: Showcase your best 3-5 projects
3. **Tell a story**: Each project should have a clear problem, solution, and outcome
4. **Add analytics**: Consider adding Google Analytics to track visitors
5. **Performance**: Optimize images before adding them (use WebP format when possible)

## 🛠 Need Help?

- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Lucide Icons: https://lucide.dev

Good luck with your portfolio! 🚀


