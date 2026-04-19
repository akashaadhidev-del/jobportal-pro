import { c as createLucideIcon, m as motion } from "./AppLayout-BcyRbxfL.js";
import { j as jsxRuntimeExports } from "./index-9_dld51r.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
function StatCard({
  label,
  value,
  icon,
  trend,
  trendUp,
  index = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3, delay: index * 0.08 },
      className: "glass rounded-xl p-5 flex items-start gap-4",
      "data-ocid": `stat.card.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-lg bg-primary/10 text-primary flex-shrink-0", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-1", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: value }),
          trend && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: `text-xs mt-1 ${trendUp ? "text-[oklch(0.75_0.18_150)]" : "text-destructive"}`,
              children: [
                trendUp ? "↑" : "↓",
                " ",
                trend
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  Clock as C,
  StatCard as S
};
