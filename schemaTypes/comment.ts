import { defineType, defineField } from "sanity";

export const comment = defineType({
  name: "comment",
  title: "Comment",
  type: "document",
  fields: [
    defineField({
      name: "fullname",
      title: "Full Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "country",
      title: "Country",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "stars",
      title: "Stars",
      type: "number",
      options: { list: [1, 2, 3, 4, 5] },
      validation: (Rule) => Rule.required().integer().min(1).max(5),
    }),

    defineField({
      name: "comment",
      title: "Comment",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "plan",
      title: "Selected Plan",
      type: "reference",
      to: [{ type: "plan" }],
    }),

    defineField({
      name: "show",
      title: "Show Comment",
      type: "boolean",
      description: "Turn on to show this comment on the website",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      fullname: "fullname",
      country: "country",
      stars: "stars",
      plan: "plan.title.en",
      show: "show",
    },
    prepare: ({ fullname, country, stars, plan, show }) => ({
      title: fullname,
      subtitle: [show ? "Shown" : "Hidden", stars && "★".repeat(stars), country, plan]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
