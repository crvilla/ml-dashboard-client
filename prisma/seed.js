import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const roles = [
    { name: 'SUPER_ADMIN' },
    { name: 'ADMIN' },
    { name: 'MANAGER' },
    { name: 'SALES_AGENT' },
    { name: 'VIEWER' }
  ]

  for (const role of roles) {
    const existingRole = await prisma.roleLeads.findUnique({
      where: { name: role.name }
    })

    if (!existingRole) {
      await prisma.roleLeads.create({ data: role })
      console.log(`🆕 Rol creado: ${role.name}`)
    } else {
      console.log(`✅ Rol ya existe: ${role.name}`)
    }
  }

  console.log('🎉 Seed de roles completo')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
