import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

type CategoryType = { id: string; name: string }

async function main() {
  console.log('🌱 Seeding database...')

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'นิยาย' },
      update: {},
      create: { name: 'นิยาย' },
    }),
    prisma.category.upsert({
      where: { name: 'พัฒนาตนเอง' },
      update: {},
      create: { name: 'พัฒนาตนเอง' },
    }),
    prisma.category.upsert({
      where: { name: 'การ์ตูน' },
      update: {},
      create: { name: 'การ์ตูน' },
    }),
    prisma.category.upsert({
      where: { name: 'คอมพิวเตอร์' },
      update: {},
      create: { name: 'คอมพิวเตอร์' },
    }),
    prisma.category.upsert({
      where: { name: 'การเงิน' },
      update: {},
      create: { name: 'การเงิน' },
    }),
    prisma.category.upsert({
      where: { name: 'ประวัติศาสตร์' },
      update: {},
      create: { name: 'ประวัติศาสตร์' },
    }),
    prisma.category.upsert({
      where: { name: 'วิทยาศาสตร์' },
      update: {},
      create: { name: 'วิทยาศาสตร์' },
    }),
    prisma.category.upsert({
      where: { name: 'ศิลปะ' },
      update: {},
      create: { name: 'ศิลปะ' },
    }),
  ])

  console.log(`✅ Created ${categories.length} categories`)

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@bookshop.com' },
    update: {},
    create: {
      email: 'admin@bookshop.com',
      password: hashedPassword,
      name: 'Admin',
      role: 'ADMIN',
    },
  })
  console.log(`✅ Created admin user: ${admin.email}`)

  // Create sample user
  const userPassword = await bcrypt.hash('user123', 12)
  const user = await prisma.user.upsert({
    where: { email: 'user@bookshop.com' },
    update: {},
    create: {
      email: 'user@bookshop.com',
      password: userPassword,
      name: 'ผู้ใช้ทดสอบ',
      role: 'USER',
    },
  })
  console.log(`✅ Created sample user: ${user.email}`)

  // Create books
  const novelCategory = categories.find((c: CategoryType) => c.name === 'นิยาย')!
  const selfHelpCategory = categories.find((c: CategoryType) => c.name === 'พัฒนาตนเอง')!
  const comicCategory = categories.find((c: CategoryType) => c.name === 'การ์ตูน')!
  const computerCategory = categories.find((c: CategoryType) => c.name === 'คอมพิวเตอร์')!
  const financeCategory = categories.find((c: CategoryType) => c.name === 'การเงิน')!

  const books = await Promise.all([
    prisma.book.create({
      data: {
        title: 'แฮร์รี่ พอตเตอร์ กับศิลาอาถรรพ์',
        author: 'J.K. Rowling',
        description: 'เรื่องราวของเด็กชายกำพร้าที่ค้นพบว่าตนเองเป็นพ่อมด และได้เข้าเรียนที่โรงเรียนเวทมนตร์ฮอกวอตส์',
        price: 350,
        stock: 25,
        categoryId: novelCategory.id,
      },
    }),
    prisma.book.create({
      data: {
        title: 'เจ้าชายน้อย',
        author: 'Antoine de Saint-Exupéry',
        description: 'นิทานปรัชญาที่เล่าเรื่องราวของเจ้าชายน้อยจากดาวเคราะห์ดวงเล็กๆ',
        price: 199,
        stock: 30,
        categoryId: novelCategory.id,
      },
    }),
    prisma.book.create({
      data: {
        title: 'คิดเป็น รวยเป็น',
        author: 'Napoleon Hill',
        description: 'หนังสือพัฒนาตนเองที่สอนวิธีคิดเพื่อความสำเร็จ',
        price: 295,
        stock: 15,
        categoryId: selfHelpCategory.id,
      },
    }),
    prisma.book.create({
      data: {
        title: 'Atomic Habits',
        author: 'James Clear',
        description: 'วิธีสร้างนิสัยดีและทำลายนิสัยเสียด้วยการเปลี่ยนแปลงเล็กๆ',
        price: 399,
        stock: 20,
        categoryId: selfHelpCategory.id,
      },
    }),
    prisma.book.create({
      data: {
        title: 'สอนลูกให้รวย',
        author: 'Robert Kiyosaki',
        description: 'หนังสือการเงินที่สอนแนวคิดเรื่องเงินและการลงทุน',
        price: 320,
        stock: 18,
        categoryId: financeCategory.id,
      },
    }),
    prisma.book.create({
      data: {
        title: 'ศิลปะแห่งการไม่แคร์',
        author: 'Mark Manson',
        description: 'หนังสือที่สอนให้เราเลือกแคร์ในสิ่งที่สำคัญจริงๆ',
        price: 285,
        stock: 22,
        categoryId: selfHelpCategory.id,
      },
    }),
    prisma.book.create({
      data: {
        title: 'โดราเอมอน เล่ม 1',
        author: 'Fujiko F. Fujio',
        description: 'การ์ตูนยอดนิยมเรื่องหุ่นยนต์แมวจากอนาคต',
        price: 75,
        stock: 50,
        categoryId: comicCategory.id,
      },
    }),
    prisma.book.create({
      data: {
        title: 'One Piece เล่ม 1',
        author: 'Eiichiro Oda',
        description: 'การ์ตูนผจญภัยเรื่องโจรสลัดหมวกฟาง',
        price: 85,
        stock: 45,
        categoryId: comicCategory.id,
      },
    }),
    prisma.book.create({
      data: {
        title: 'Python สำหรับผู้เริ่มต้น',
        author: 'ดร.สมชาย',
        description: 'หนังสือสอนเขียนโปรแกรม Python ตั้งแต่พื้นฐาน',
        price: 450,
        stock: 12,
        categoryId: computerCategory.id,
      },
    }),
    prisma.book.create({
      data: {
        title: 'JavaScript Modern',
        author: 'John Doe',
        description: 'เรียนรู้ JavaScript สมัยใหม่ ES6+',
        price: 520,
        stock: 10,
        categoryId: computerCategory.id,
      },
    }),
  ])

  console.log(`✅ Created ${books.length} books`)
  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
