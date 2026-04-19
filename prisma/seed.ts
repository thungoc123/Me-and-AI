import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.article.deleteMany()
  await prisma.keyConcept.deleteMany()
  await prisma.series.deleteMany()
  await prisma.domain.deleteMany()
  await prisma.project.deleteMany()

  const project = await prisma.project.create({
    data: {
      name: 'My Personal Knowledge Base',
      domains: {
        create: [
          {
            name: 'Computer Science',
            series: {
              create: [
                {
                  name: 'System Design',
                  keyConcepts: {
                    create: [
                      {
                        name: 'Distributed Systems',
                        description: 'Concepts behind building reliable distributed systems, consensus algorithms, and fault tolerance.',
                        articles: {
                          create: [
                            {
                              title: 'CAP Theorem Explained',
                              content: '# CAP Theorem\n\nThe CAP theorem states that a distributed data store can only provide two of the following three guarantees:\n\n1. **Consistency**: Every read receives the most recent write or an error.\n2. **Availability**: Every request receives a (non-error) response, without the guarantee that it contains the most recent write.\n3. **Partition tolerance**: The system continues to operate despite an arbitrary number of messages being dropped (or delayed) by the network between nodes.\n\n### Why does this matter?\n\nBecause network failures are a given (`P`), you must choose between `C` and `A` in a distributed architecture.\n\n> "In the presence of a network partition, one has to choose between consistency and availability." - Eric Brewer',
                            },
                            {
                              title: 'Eventual Consistency',
                              content: '# Eventual Consistency\n\nEventual consistency is a consistency model used in distributed computing to achieve high availability that informally guarantees that, if no new updates are made to a given data item, eventually all accesses to that item will return the last updated value.\n\n```javascript\n// Pseudo code for eventual consistency model\nfunction queryData(node) {\n  return node.latestData;\n}\n```\n\nIt trades immediate freshness for lower latency and partition tolerance.',
                            }
                          ]
                        }
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            name: 'Philosophy',
            series: {
              create: [
                {
                  name: 'Stoicism',
                  keyConcepts: {
                    create: [
                      {
                        name: 'Dichotomy of Control',
                        description: 'The core stoic principle of separating what we can control from what we cannot.',
                        articles: {
                          create: [
                            {
                              title: 'Focus on What Matters',
                              content: '# The Dichotomy of Control\n\nEpictetus famously stated:\n\n> "Some things are in our control and others not. Things in our control are opinion, pursuit, desire, aversion, and, in a word, whatever are our own actions. Things not in our control are body, property, reputation, command, and, in one word, whatever are not our own actions."\n\nThis simple heuristic provides extreme clarity in daily operations.',
                            }
                          ]
                        }
                      }
                    ]
                  }
                }
              ]
            }
          }
        ]
      }
    }
  })

  console.log('Seed completed perfectly!')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
