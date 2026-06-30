# Shelf Intelligence CSV Agent App v5 Manual

## New features
- Real-time alert banners for shelf critical, warehouse OOS, and auto-created tasks.
- Decision explanation panel for selected SKU.
- Auto task creation when shelf hits critical level and warehouse has stock.
- Critical restocking tasks are auto-approved and auto-assigned.
- Management approval is required only for substitution tasks.
- Planogram blueprint mapping function.
- Temporary before/after substitution planogram overlay.
- Auto refresh every 10 seconds to rerun agents and refresh CSV-driven statistics.

## Rules
Restocking: if shelf stock is critical and warehouse stock is available, the agent creates an APPROVED replenishment task automatically.
Substitution: if warehouse stock is depleted or substitution is requested, the agent creates a PENDING_APPROVAL substitution task.
Planogram: blueprint shows planned allocation only; the temporary overlay does not modify planogram CSV.
