# 🔧 Frontend-Backend Alignment Fixes

## Issues Found and Fixes Required

### 1. ✅ Admin API Endpoints - Trailing Slashes

**Issue:** Django REST Framework requires trailing slashes, but frontend may not always include them.

**Frontend Code:** `boba-cheers-frontend/src/lib/api.ts`
```typescript
// Current (may fail):
getStoreAdmins: () => api.get<ApiResponse>('/admin/store-admins'),
createStoreAdmin: (data: any) => api.post<ApiResponse>('/admin/store-admins', data),
```

**Fix Required:**
```typescript
// Should be:
getStoreAdmins: () => api.get<ApiResponse>('/admin/store-admins/'),
createStoreAdmin: (data: any) => api.post<ApiResponse>('/admin/store-admins/', data),
updateStoreAdmin: (id: string, data: any) =>
  api.patch<ApiResponse>(`/admin/store-admins/${id}/`, data),
deleteStoreAdmin: (id: string) => api.delete<ApiResponse>(`/admin/store-admins/${id}/`),
```

---

### 2. ✅ Store Admin Login Response Structure

**Issue:** Frontend expects `admin.outlet.id` but need to verify backend response structure.

**Backend Response:** `{ success: true, data: { admin: { id, username, outlet: { id, name, ... } }, access_token } }`

**Frontend Code:** `boba-cheers-frontend/src/app/admin/login/page.tsx`
```typescript
// Current:
outletId: admin.outlet.id,
```

**Status:** ✅ This should work if backend returns nested outlet object. Need to verify.

---

### 3. ✅ User List API - Paginated Response

**Issue:** Django returns paginated response with different structure than frontend expects.

**Backend Response Structure:**
```json
{
  "count": 100,
  "next": "http://...?page=2",
  "previous": null,
  "results": [...]
}
```

**Frontend Expects:**
```json
{
  "success": true,
  "message": "...",
  "data": [...]
}
```

**Fix Required:** Update frontend to handle paginated response OR update backend to wrap in success format.

---

### 4. ✅ Order Response Fields

**Backend Returns:**
- `outlet_name` (from serializer)
- `status_display` (from serializer)
- `order_type_display` (from serializer)
- `order_items` (array)

**Frontend Uses:**
- `outlet_name` ✅
- `status` ✅
- `order_type` ✅
- `order_items` ✅

**Status:** ✅ Should be compatible, but verify field names match.

---

### 5. ✅ Product Stock Toggle

**Backend Expects:**
```json
{
  "outletId": "uuid",
  "isOutOfStock": true
}
```

**Frontend Sends:**
```typescript
{
  outletId: data.outletId,
  isOutOfStock: data.isOutOfStock,
}
```

**Status:** ✅ Matches!

---

### 6. ✅ Order Creation

**Backend Expects:**
```json
{
  "outlet_id": "uuid",
  "order_type": "DINE_IN" | "TAKEAWAY",
  "table_number": "string" | null,
  "items": [
    {
      "product_id": "uuid",
      "quantity": 1,
      "customizations": {}
    }
  ]
}
```

**Frontend Sends:**
```typescript
{
  outlet_id: outletId,
  order_type: orderType,
  table_number: orderType === 'DINE_IN' ? tableNumber : null,
  items: items.map((item) => ({
    product_id: item.productId,
    quantity: item.quantity,
    customizations: item.customizations,
  })),
}
```

**Status:** ✅ Matches!

---

### 7. ✅ Product Filtering

**Backend Query Params:**
- `outletId` (camelCase) ✅
- `category` ✅

**Frontend Sends:**
```typescript
const params: any = { outletId: selectedOutlet };
if (selectedCategory !== 'All') {
  params.category = selectedCategory;
}
```

**Status:** ✅ Matches!

---

## 🔧 Required Fixes

### Fix 1: Admin API Endpoints (CRITICAL)

**File:** `boba-cheers-frontend/src/lib/api.ts`

```typescript
// Admin APIs
export const adminApi = {
  // Store Admins - ADD TRAILING SLASHES
  getStoreAdmins: () => api.get<ApiResponse>('/admin/store-admins/'),
  createStoreAdmin: (data: any) => api.post<ApiResponse>('/admin/store-admins/', data),
  updateStoreAdmin: (id: string, data: any) =>
    api.patch<ApiResponse>(`/admin/store-admins/${id}/`, data),
  deleteStoreAdmin: (id: string) => api.delete<ApiResponse>(`/admin/store-admins/${id}/`),

  // Users - ADD TRAILING SLASHES
  getUsers: (params?: { page?: number; limit?: number; search?: string }) =>
    api.get<ApiResponse>('/admin/users/', { params }),
  toggleUserBlock: (userId: string, isBlocked: boolean) =>
    api.patch<ApiResponse>(`/admin/users/${userId}/block/`, { is_blocked: isBlocked }),
};
```

**Note:** Also fix `isBlocked` → `is_blocked` for consistency.

---

### Fix 2: User List Response Handling

**File:** `boba-cheers-frontend/src/lib/api.ts` (if used)

**Option A:** Update backend to wrap paginated response (recommended for consistency)

**Option B:** Update frontend to handle paginated response:
```typescript
getUsers: async (params?: { page?: number; limit?: number; search?: string }) => {
  const response = await api.get('/admin/users/', { params });
  // Handle paginated response
  if (response.data.results) {
    return {
      ...response,
      data: {
        success: true,
        message: 'Users retrieved successfully',
        data: response.data.results,
        pagination: {
          count: response.data.count,
          next: response.data.next,
          previous: response.data.previous,
        }
      }
    };
  }
  return response;
},
```

---

### Fix 3: Verify Store Admin Login Response

**File:** `boba-cheers-frontend/src/app/admin/login/page.tsx`

**Current:**
```typescript
outletId: admin.outlet.id,
```

**Verify:** Backend returns nested outlet. If not, update to:
```typescript
outletId: admin.outlet_id || admin.outlet?.id,
```

---

## 📋 Testing Checklist

After fixes, test:

- [ ] Store Admin Login
- [ ] Store Admin Dashboard (fetch orders)
- [ ] User List (if super admin portal exists)
- [ ] Order Creation
- [ ] Order Status Update
- [ ] Product Stock Toggle
- [ ] Product Filtering by Outlet

---

## 🚀 Quick Fix Script

Run these fixes automatically:

```bash
# Fix admin API endpoints
# (Manual edit required in api.ts)
```

---

## 📝 Notes

1. **Django REST Framework** automatically adds trailing slashes in some cases, but it's best practice to include them explicitly.

2. **Response Format:** All Django endpoints should return:
   ```json
   {
     "success": true,
     "message": "...",
     "data": {...}
   }
   ```

3. **Field Naming:** 
   - Backend uses `snake_case` for request/response fields
   - Frontend uses `camelCase` internally but converts to `snake_case` for API calls
   - Query params can use `camelCase` (as seen in products endpoint)

4. **Pagination:** User list endpoint uses DRF pagination which returns different structure. Consider wrapping it for consistency.

