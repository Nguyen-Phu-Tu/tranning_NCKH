# auth.dto.ts — Kiểm tra form đăng ký và đăng nhập tại gateway

[`gateway/src/modules/auth/auth.dto.ts`](../../../../../../../gateway/src/modules/auth/auth.dto.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`LoginDto` yêu cầu username dạng chuỗi, trim, dài 1–255. password bắt buộc là chuỗi. `RegisterDto` kế thừa và bổ sung email trim đúng định dạng cùng ràng buộc mật khẩu tối thiểu 6 ký tự, tối đa 72 byte.

ValidationPipe kiểm tra trước controller. Đăng nhập chuyển tiếp để Python kiểm tra mật khẩu kể cả khi chuỗi ngắn. Quy tắc email dùng IsEmail ở đây và EmailStr ở Python.

**Vị trí trong mã**

[`LoginDto`](../../../../../../../gateway/src/modules/auth/auth.dto.ts#L4) · [`RegisterDto`](../../../../../../../gateway/src/modules/auth/auth.dto.ts#L9)

## Ví dụ và cách kiểm tra

Chuỗi Unicode 25 ký tự, mỗi ký tự ba byte, vượt 72 byte. 422 không chứa nội dung trường nhập.

Chạy test invalid bodies của gateway. Đối chiếu hàm validate_password bên FastAPI.

## Đọc cùng

- [Định tuyến tài khoản tại gateway](../auth.controller.ts/README.md) · [`gateway/src/modules/auth/auth.controller.ts`](../../../../../../../gateway/src/modules/auth/auth.controller.ts)
- [Chuyển kiểu DTO và tạo lỗi 422](../../../common/validation.ts/README.md) · [`gateway/src/common/validation.ts`](../../../../../../../gateway/src/common/validation.ts)
- [Kiểm tra dữ liệu tài khoản và lọc hồ sơ trả về](../../../../../backend/app/modules/auth/schemas.py/README.md) · [`backend/app/modules/auth/schemas.py`](../../../../../../../backend/app/modules/auth/schemas.py)
- [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../../../../test/gateway.test.cjs/README.md) · [`gateway/test/gateway.test.cjs`](../../../../../../../gateway/test/gateway.test.cjs)
