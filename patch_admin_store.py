with open("src/features/admin/store/admin-store.ts", "r") as f:
    content = f.read()

old_persist = """export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({"""

new_persist = """export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({"""

# wait, I need to look at the persist options which are at the bottom of the file
