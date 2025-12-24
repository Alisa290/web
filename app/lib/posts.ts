export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  tags: string[];
};

let posts: Post[] = [
  {
    slug: 'hello-nextjs',
    title: 'Hello Next.js!',
    excerpt: 'เริ่มต้นทำเว็บด้วย Next.js App Router',
    content: `
Next.js เป็น React Framework ที่ได้รับความนิยมมาก
- App Router
- Dynamic Routes
- Server Components
    `,
    date: '2025-12-16',
    tags: ['nextjs', 'webdev'],
  },
  {
    slug: 'learn-typescript',
    title: 'เริ่มต้น TypeScript',
    excerpt: 'ทำความรู้จัก TypeScript สำหรับมือใหม่',
    content: `
TypeScript ช่วยลด bug และเพิ่มความปลอดภัยของโค้ด
- Type
- Interface
- Generics
    `,
    date: '2025-12-14',
    tags: ['typescript', 'javascript'],
  },
  {
    slug: 'react-basics',
    title: 'พื้นฐาน React',
    excerpt: 'เรียนรู้แนวคิดพื้นฐานของ React',
    content: `
React เป็น Library สำหรับสร้าง UI
- Component
- Props
- State
    `,
    date: '2025-12-12',
    tags: ['react', 'frontend'],
  },
  {
    slug: 'css-tailwind',
    title: 'จัดการ CSS ด้วย Tailwind',
    excerpt: 'เขียน CSS ได้เร็วขึ้นด้วย Tailwind CSS',
    content: `
Tailwind เป็น Utility-first CSS
- Flex
- Grid
- Responsive
    `,
    date: '2025-12-10',
    tags: ['css', 'tailwind'],
  },
  {
    slug: 'dynamic-routing',
    title: 'Dynamic Routing ใน Next.js',
    excerpt: 'การทำ URL แบบ dynamic ด้วย slug',
    content: `
Dynamic Routing ใช้โฟลเดอร์ [slug]
- useParams
- generateStaticParams
    `,
    date: '2025-12-08',
    tags: ['nextjs', 'routing'],
  },

  ];

  
export function getPosts() { return posts; }
export function addPost(p: Post) { posts = [p, ...posts]; }
// (optional)
export function deletePost(slug: string) { posts = posts.filter(p => p.slug !== slug); }

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getAllPosts() {
  return posts;
}
export function updatePost(slug: string, data: Partial<Post>) {
  posts = posts.map((p) =>
    p.slug === slug ? { ...p, ...data } : p
  );
}

