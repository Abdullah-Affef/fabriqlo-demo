export default [
  {
    ignores: [".next/**", "node_modules/**", "prisma/**"],
  },
  {
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "off",
    },
  },
];
