# Velpet — Interactive Brand Experience & E-commerce

**JavaScript | Three.js | GSAP | HTML5 | CSS3 | Vite**

[Explore Brand Presentation](https://danielurbinan.github.io/Velpet/) · [Visit E-commerce](https://danielurbinan.github.io/Velpet/shop.html)

![Velpet Brand Presentation](./screenshots/brand-presentation.webp)

## Project Overview

Velpet is a pet-care brand concept that combines an immersive
3D brand presentation with a responsive e-commerce website.

The project was developed to explore how digital storytelling,
interactive experiences, visual identity, and front-end
development can work together to create a memorable online
shopping experience.

Velpet consists of two interconnected experiences.

## Dataset Information

This project uses an educational dataset representing a fictional
business scenario.

- **Brand Presentation** — An interactive introduction to the
  brand through 3D models, animations, and visual storytelling.
- **E-commerce Website** — A responsive shopping interface
  designed to help pet owners discover and explore products.

## Project Highlights

| Feature | Implementation |
|---|---|
| 3D Rendering | Three.js |
| Interactive Animations | GSAP & ScrollTrigger |
| Development Environment | Vite |
| Responsive Design | HTML5 & CSS3 |
| Programming Language | JavaScript |
| Model Optimization | Lossless Gzip Compression |
| Image Optimization | WebP |
| Deployment | GitHub Pages |

---

## The Challenge

One of the main challenges was creating a visually engaging
digital experience while maintaining strong performance,
accessibility, and usability.

Integrating high-quality 3D models, scroll-driven animations,
and multiple visual assets introduced significant loading
and rendering challenges.

Additionally, the website needed to maintain a consistent
brand identity across two different experiences while adapting
to multiple screen sizes and devices.

The development process focused on answering several questions.

- How can 3D experiences strengthen a brand's digital identity?
- How can animations guide users through a visual narrative?
- How can large 3D assets be optimized without losing quality?
- How can an e-commerce interface remain intuitive and visually consistent?
- How can visual complexity and website performance be balanced?

---

# 01. Interactive Brand Presentation

![Velpet 3D Experience](./screenshots/3d-experience.webp)

The brand presentation introduces Velpet through an immersive
experience designed to communicate its personality, values,
and connection with pets and their owners.

I developed a scroll-driven visual narrative that combines
interactive 3D models, typography, transitions, and animated
elements.

## Key Features

- Interactive 3D pet models.
- Scroll-driven animations.
- Smooth transitions between scenes.
- Dynamic visual storytelling.
- Animated typography.
- Responsive layouts.
- Custom loading experience.
- Optimized 3D asset delivery.

## 3D Development

I used Three.js to integrate and render 3D models directly
within the browser.

The implementation involved working with scenes, cameras,
lighting, materials, model positioning, and rendering.

I integrated GSAP and ScrollTrigger to synchronize animations
with user scrolling and control transitions throughout the
brand presentation.

### Technologies

- Three.js
- WebGL
- GLTFLoader
- GSAP
- ScrollTrigger
- JavaScript

[Explore the Brand Presentation →](https://danielurbinan.github.io/Velpet/)

---

# 02. E-commerce Website

![Velpet E-commerce Website](./screenshots/ecommerce.webp.webp)

The e-commerce experience was designed to provide pet owners
with a welcoming and intuitive environment for discovering
pet-care products.

The interface combines a consistent visual identity, structured
navigation, product categories, promotional content, and
responsive layouts.

## Key Features

- Responsive storefront.
- Product category navigation.
- Interactive product carousels.
- Promotional banners.
- Product cards.
- Search interface.
- Shopping cart interface.
- Mobile-friendly layouts.
- Interactive hover effects.

## Product Discovery

![Velpet Product Section](./screenshots/products.webp)

I designed the product sections to help users explore different
categories while maintaining a clear visual hierarchy.

The interface emphasizes product visibility, intuitive navigation,
and consistency across different sections of the website.

## UI/UX Design

The visual identity was developed around the relationship
between pets and their owners.

The design combines natural colors, rounded components,
expressive typography, and playful visual elements to create
a friendly and recognizable brand.

### Design Principles

- Visual consistency.
- Intuitive navigation.
- Clear information hierarchy.
- Responsive components.
- Accessible interactions.
- Consistent brand identity.

[Visit the E-commerce Website →](https://danielurbinan.github.io/Velpet/shop.html)

---

# 03. Performance Optimization

![Lighthouse Performance Results](./screenshots/performance.webp)

Performance optimization became one of the most important
technical stages of the project.

The initial implementation required downloading large 3D
models and visual assets, increasing network usage and
affecting loading performance.

I investigated these issues using Chrome DevTools,
the Network panel, and Lighthouse.

## 3D Model Compression

I implemented lossless Gzip compression to reduce the transfer
size of the 3D models while preserving their original geometry,
textures, and visual quality.

| 3D Model | Original Size | Compressed Size |
|---|---:|---:|
| Dog | 28.40 MB | 17.39 MB |
| German Shepherd | 25.35 MB | 16.38 MB |
| Terrier | 2.47 MB | 2.10 MB |
| **Total** | **56.22 MB** | **35.87 MB** |

**Total download size reduction: 36.2%**

## Custom Model Loading

I developed a custom asynchronous loading module to handle
compressed 3D assets using JavaScript.

The loading process includes:

- Parallel model loading using Promise.all().
- Compressed asset retrieval through the Fetch API.
- Browser-native Gzip decompression.
- Binary GLB file validation.
- Three.js model parsing.
- Automatic fallback to original model files.
- Error handling for unsupported browsers.

## Additional Optimizations

- Image conversion to WebP.
- Resource loading improvements.
- Asset organization.
- JavaScript modularization.
- Responsive rendering adjustments.
- Production builds using Vite.

## Lighthouse Results

The brand presentation achieved the following results during
the final local production-preview audit.

| Metric | Score |
|---|---:|
| Performance | 93/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

The performance score improved from 61 to 93 following
optimization, representing an increase of 32 points.

> Lighthouse results may vary depending on device,
> network conditions, browser settings, and testing environment.

---

## Technical Skills Demonstrated

| Area | Skills |
|---|---|
| Front-End Development | HTML5, CSS3, JavaScript |
| 3D Development | Three.js, WebGL, GLTFLoader |
| Animation | GSAP, ScrollTrigger |
| UI/UX Design | Responsive Design, Visual Hierarchy |
| Asynchronous Programming | Fetch API, Promises, Async/Await |
| Performance Optimization | Gzip, WebP, Resource Loading |
| Development Tools | Vite, npm, Chrome DevTools |
| Version Control | Git, GitHub |
| Deployment | GitHub Pages |

---

## Installation & Local Development

### 1. Clone the repository

    git clone https://github.com/DanielUrbinan/Velpet.git

### 2. Navigate to the project directory

    cd Velpet

### 3. Install dependencies

    npm install

### 4. Start the development server

    npm run dev

### 5. Generate a production build

    npm run build

### 6. Preview the production build

    npm run preview

---

## Project Status

The interactive brand presentation and the e-commerce
front-end have been developed and deployed.

Velpet is currently a personal front-end portfolio project.
Additional shopping functionality is planned for future
development.

### Future Improvements

- [ ] Functional product search.
- [ ] Dynamic product filtering.
- [ ] Shopping cart functionality.
- [ ] Product sorting.
- [ ] Backend integration.
- [ ] Database integration.
- [ ] Customer authentication.
- [ ] Checkout functionality.

---

## What I Learned

Velpet strengthened my understanding of modern front-end
development, interactive 3D experiences, asynchronous
programming, and performance optimization.

One of the most valuable lessons was understanding how
technical decisions directly influence the user experience.

Working with large 3D assets challenged me to investigate
network performance, browser capabilities, compression
techniques, and efficient resource loading.

The project also allowed me to combine creativity with
analytical problem-solving by measuring performance,
identifying bottlenecks, implementing solutions, and
evaluating their results.

---

## Author

**Daniel Urbina**

Data Analyst | Machine Learning | Web Development

[LinkedIn](https://www.linkedin.com/in/daniel-urbina-6532981aa/) ·
[GitHub](https://github.com/DanielUrbinan)
