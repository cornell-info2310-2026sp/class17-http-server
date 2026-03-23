use('app')
db.dropDatabase(); // clear database, then recreate it

db.createCollection('space')

db.space.insertOne({
  name: "Galaxy",
  description: "A galaxy is a collection of stars, gas, and dust held together by gravity.",
  source: "Microsoft Copilot"
})

db.space.insertMany([
  {
    name: "Asteroid",
    description: "An asteroid is a small rocky body that orbits the sun.",
    source: "Microsoft Copilot"
  },
  {
    name: "Black Hole",
    description: "A black hole, a region of space where gravity is so strong that nothing can escape it.",
    source: "Microsoft Copilot",
  },
  {
    name: "Cloud Nebulae",
    description: "A cloud of gas and dust in space.",
    source: "Microsoft Copilot",
  },
  {
    name: "Distant Space",
    description: "",
    source: "Microsoft Copilot"
  },
  {
    name: "Galaxy Collision",
    description: "A galaxy collision is a cosmic event that occurs when two or more galaxies come close enough to interact gravitationally.",
    source: "Microsoft Copilot"
  },
  {
    name: "Moon",
    source: "Microsoft Copilot"
  },
  {
    name: "Pulsar",
    description: "A pulsar is a rapidly rotating neutron star that emits beams of electromagnetic radiation.",
    source: "Microsoft Copilot",
  },
  {
    name: "Star Death",
    description: "The death of a star is a natural part of its life cycle.",
    source: "Microsoft Copilot"
  },
  {
    name: "Sun",
    description: "The sun is a star at the center of our solar system.",
    source: "Microsoft Copilot"
  }
])

db.createCollection('questions')

db.questions.insertMany([
  {
    question: "What is a galaxy?",
    answer: "<p>A galaxy is a huge collection of stars, gas, and dust held together by gravity. Our solar system is part of the <strong>Milky Way</strong> galaxy.</p>",
    source: "Microsoft Copilot"
  },
  {
    question: "How do black holes work?",
    answer: "<p>A black hole is a region of space where gravity is so strong that nothing, not even light, can escape <em>once it crosses the event horizon</em>.</p>",
    source: "Microsoft Copilot"
  },
  {
    question: "What is a pulsar?",
    answer: "<p>A pulsar is a rapidly rotating neutron star that emits beams of radiation. As it spins, those beams sweep across space like a lighthouse signal.</p>",
    source: "Microsoft Copilot"
  }
])
