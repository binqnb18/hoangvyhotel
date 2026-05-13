import { serve } from "https://deno.land/std@0.192.0/http/server.ts";

serve(async (req) => {
  // ✅ CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "*",
      },
    });
  }

  try {
    const { name, phone, email, checkin, checkout, roomType, quantity, note, nights, totalPrice } = await req.json();

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not configured");
    }

    const roomLabels: Record<string, string> = {
      single: "Phòng Đơn (Superior)",
      twin: "Phòng Đôi Nhỏ (Twin Bed)",
      king: "Phòng Đôi Lớn (King Bed)",
    };

    const roomLabel = roomLabels[roomType] || roomType;

    const formatDate = (dateStr: string) => {
      if (!dateStr) return "";
      const [y, m, d] = dateStr.split("-");
      return `${d}/${m}/${y}`;
    };

    const formatPrice = (n: number) =>
      n.toLocaleString("vi-VN") + "đ";

    const htmlBody = `
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Yêu cầu đặt phòng mới</title>
</head>
<body style="margin:0;padding:0;background:#f5f0e8;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f0e8;padding:32px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);max-width:600px;width:100%;">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#8B6914,#C9A84C);padding:32px 40px;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:300;letter-spacing:2px;">HOÀNG VY HOTEL</h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:13px;letter-spacing:1px;">YÊU CẦU ĐẶT PHÒNG MỚI</p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:36px 40px;">
              <p style="margin:0 0 24px;color:#555;font-size:15px;line-height:1.6;">
                Bạn vừa nhận được một yêu cầu đặt phòng mới từ website. Vui lòng liên hệ khách hàng để xác nhận.
              </p>

              <!-- Guest Info -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                <tr>
                  <td style="padding-bottom:12px;">
                    <p style="margin:0 0 16px;font-size:13px;font-weight:700;color:#8B6914;letter-spacing:1.5px;text-transform:uppercase;border-bottom:2px solid #f0e6cc;padding-bottom:8px;">Thông tin khách hàng</p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;width:40%;">
                          <span style="color:#888;font-size:13px;">Họ tên</span>
                        </td>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#1a1a1a;font-size:14px;font-weight:600;">${name}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#888;font-size:13px;">Số điện thoại</span>
                        </td>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <a href="tel:${phone}" style="color:#8B6914;font-size:14px;font-weight:700;text-decoration:none;">${phone}</a>
                        </td>
                      </tr>
                      ${email ? `
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#888;font-size:13px;">Email</span>
                        </td>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#1a1a1a;font-size:14px;">${email}</span>
                        </td>
                      </tr>` : ""}
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Booking Info -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                <tr>
                  <td style="padding-bottom:12px;">
                    <p style="margin:0 0 16px;font-size:13px;font-weight:700;color:#8B6914;letter-spacing:1.5px;text-transform:uppercase;border-bottom:2px solid #f0e6cc;padding-bottom:8px;">Chi tiết đặt phòng</p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;width:40%;">
                          <span style="color:#888;font-size:13px;">Loại phòng</span>
                        </td>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#1a1a1a;font-size:14px;font-weight:600;">${roomLabel}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#888;font-size:13px;">Số phòng</span>
                        </td>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#1a1a1a;font-size:14px;">${quantity} phòng</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#888;font-size:13px;">Nhận phòng</span>
                        </td>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#1a1a1a;font-size:14px;font-weight:600;">${formatDate(checkin)}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#888;font-size:13px;">Trả phòng</span>
                        </td>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#1a1a1a;font-size:14px;font-weight:600;">${formatDate(checkout)}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#888;font-size:13px;">Số đêm</span>
                        </td>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#1a1a1a;font-size:14px;">${nights} đêm</span>
                        </td>
                      </tr>
                      ${note ? `
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#888;font-size:13px;">Ghi chú</span>
                        </td>
                        <td style="padding:8px 0;border-bottom:1px solid #f5f0e8;">
                          <span style="color:#1a1a1a;font-size:14px;">${note}</span>
                        </td>
                      </tr>` : ""}
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Total Price -->
              ${totalPrice > 0 ? `
              <table width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#8B6914,#C9A84C);border-radius:12px;margin-bottom:24px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td>
                          <span style="color:rgba(255,255,255,0.85);font-size:13px;">Tổng dự kiến</span>
                        </td>
                        <td align="right">
                          <span style="color:#ffffff;font-size:22px;font-weight:700;">${formatPrice(totalPrice)}</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>` : ""}

              <!-- CTA -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding:8px 0 24px;">
                    <a href="tel:${phone}" style="display:inline-block;background:linear-gradient(135deg,#8B6914,#C9A84C);color:#ffffff;text-decoration:none;padding:14px 36px;border-radius:50px;font-size:15px;font-weight:600;letter-spacing:0.5px;">
                      📞 Gọi ngay cho khách: ${phone}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#f5f0e8;padding:20px 40px;text-align:center;border-top:1px solid #e8dcc8;">
              <p style="margin:0;color:#aaa;font-size:12px;">Email tự động từ website Hoàng Vy Hotel · Quy Nhơn, Bình Định</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "onboarding@resend.dev",
        to: ["hoangvyhotel@gmail.com"],
        subject: `🏨 Đặt phòng mới: ${name} – ${formatDate(checkin)} đến ${formatDate(checkout)}`,
        html: htmlBody,
      }),
    });

    if (!resendResponse.ok) {
      const errorData = await resendResponse.json();
      throw new Error(`Resend API error: ${JSON.stringify(errorData)}`);
    }

    const data = await resendResponse.json();

    return new Response(JSON.stringify({ success: true, id: data.id }), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  }
});
