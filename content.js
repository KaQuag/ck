/* Nội dung khóa học: lộ trình 8 tuần đọc chỉ số chứng khoán.
   Số liệu ví dụ lấy từ các nguồn công khai, cập nhật đến giữa tháng 12/2026 (có link nguồn trong từng bài).
   Muốn sửa nội dung: chỉ cần sửa file này, không phải động vào app.js. */
window.COURSE = {
  updated: "18/12/2026",

  modules: [
    /* ───────────────────────── TUẦN 1 ───────────────────────── */
    {
      id: "tuan-1",
      week: "Tuần 1",
      title: "Thị trường và bảng giá",
      goal: "Đọc được mọi ô trên bảng giá, hiểu tiền và cổ phiếu đi đâu sau khi khớp lệnh, và đặt đúng một lệnh LO.",
      outcome: "Đọc được 6 ô chính trên bảng giá, hiểu T+2, đặt đúng lệnh LO",
      time: "4–5 giờ",
      sections: [
        {
          h: "Mua cổ phiếu là mua cái gì?",
          html: `
<p>Một cổ phiếu là một phần sở hữu nhỏ của doanh nghiệp. Mua 100 cổ phiếu VCB nghĩa là bạn sở hữu một phần cực nhỏ của Vietcombank, được hưởng phần lợi nhuận tương ứng.</p>
<p>Nhà đầu tư kiếm tiền theo hai cách:</p>
<ul>
  <li><b>Cổ tức</b>: doanh nghiệp chia một phần lợi nhuận cho cổ đông, bằng tiền hoặc bằng cổ phiếu mới.</li>
  <li><b>Chênh lệch giá</b>: bán cổ phiếu ở giá cao hơn giá mua.</li>
</ul>
<p>Giá cổ phiếu trong ngắn hạn chạy theo cung cầu và tâm lý. Trong dài hạn, giá có xu hướng đi theo lợi nhuận của doanh nghiệp. Vì vậy cả lộ trình này xoay quanh hai câu hỏi: <b>doanh nghiệp làm ăn thế nào</b> (tuần 2–4) và <b>giá hiện tại đắt hay rẻ, mua lúc nào</b> (tuần 3–6).</p>`
        },
        {
          h: "Sàn giao dịch và chỉ số",
          html: `
<p>Cổ phiếu Việt Nam giao dịch trên ba nơi: <b>HOSE</b> (Sở GDCK TP.HCM), <b>HNX</b> (Sở GDCK Hà Nội) và <b>UPCoM</b> (thị trường cho công ty đại chúng chưa niêm yết).</p>
<div class="note"><b>Thay đổi quan trọng cuối 2026:</b> từ 28/12/2026, toàn bộ 299 cổ phiếu niêm yết trên HNX chuyển sang HOSE và áp dụng biên độ ±7%. Phiên cuối trên HNX là 23/12, ngày 24–25/12 các mã này tạm ngừng giao dịch.
<span class="src">Nguồn: <a href="https://doanhnhan.baophapluat.vn/gan-300-co-phieu-chuyen-tu-hnx-sang-hose-tu-ngay-28-12-ap-dung-bien-do-gia-7-ngay-phien-dau.html" target="_blank" rel="noopener">Pháp Luật VN</a>, <a href="https://www.finhay.com.vn/chuyen-co-phieu-niem-yet-hnx-sang-hose" target="_blank" rel="noopener">Finhay</a></span></div>
<p><b>Chỉ số</b> là con số tóm tắt giá của một rổ cổ phiếu:</p>
<ul>
  <li><b>VN-Index</b>: toàn bộ cổ phiếu trên HOSE, <i>tính theo vốn hóa</i>. Mã vốn hóa lớn (VIC, VHM, VCB...) kéo chỉ số mạnh hơn nhiều so với mã nhỏ.</li>
  <li><b>VN30 / VN100</b>: 30 và 100 mã lớn, thanh khoản cao nhất. Quỹ ETF và hợp đồng tương lai bám theo các rổ này. Danh sách được xem xét lại định kỳ.</li>
  <li><b>Độ rộng thị trường</b>: số mã tăng so với số mã giảm. Luôn đọc kèm chỉ số.</li>
</ul>
<div class="example"><div class="ex-tag">Ví dụ thực tế · 16/12/2026</div>
<p>VN-Index giảm 1,58 điểm (−0,10%) xuống 1.657,60 điểm, nhưng có tới 202 mã tăng giá, áp đảo số mã giảm. Thanh khoản HOSE đạt 12.315 tỷ đồng, thấp hơn bình quân 20 phiên.</p>
<p><b>Cách đọc:</b> chỉ số đỏ nhưng phần lớn cổ phiếu xanh, tức áp lực bán dồn vào vài mã vốn hóa lớn. Thanh khoản thấp cho thấy dòng tiền vẫn đứng ngoài, chưa phải tín hiệu tăng mạnh.</p>
<span class="src">Nguồn: <a href="https://index.vn/tin-tuc/chung-khoan-ngay-16-12-vn-index-giam-nhe-202-ma-tang-gia-ap-dao" target="_blank" rel="noopener">Index.vn</a></span></div>`
        },
        {
          h: "Năm quy tắc giao dịch phải nhớ",
          html: `
<table>
<thead><tr><th>Quy tắc</th><th>Nội dung</th><th>Điều cần nhớ</th></tr></thead>
<tbody>
<tr><td>Biên độ giá</td><td>HOSE ±7%, UPCoM ±15% so với giá tham chiếu</td><td>Một phiên trên HOSE giảm tối đa khoảng 7%, nhưng có thể giảm sàn nhiều phiên liền</td></tr>
<tr><td>Lô giao dịch</td><td>Lô chẵn: bội số 100 cổ. Lô lẻ: 1–99 cổ</td><td>Lô lẻ khớp chậm, giá thường kém hơn</td></tr>
<tr><td>Thanh toán</td><td>T+2: cổ phiếu mua hôm nay về tài khoản sau 2 ngày làm việc</td><td>Hỏi lại CTCK, vì quy định thanh toán mới (Thông tư 145/2026/TT-BTC) có hiệu lực từ 16/11/2026</td></tr>
<tr><td>Giờ giao dịch</td><td>Thứ Hai–thứ Sáu, khoảng 9:00–15:00, nghỉ trưa 11:30–13:00</td><td>Đầu và cuối phiên thường biến động mạnh nhất</td></tr>
<tr><td>Phí và thuế</td><td>Phí môi giới tùy CTCK (thường 0–0,35% mỗi chiều); thuế 0,1% trên giá trị bán</td><td>Một vòng mua–bán mất khoảng 0,3–0,4%</td></tr>
</tbody></table>
<p class="src">Nguồn: <a href="https://www.dsc.com.vn/kien-thuc/cac-quy-dinh-giao-dich-chung-khoan-quan-trong-ma-nguoi-moi-can-biet" target="_blank" rel="noopener">DSC</a>, <a href="https://cafef.vn/noi-bien-do-chung-khoan-nha-dau-tu-doi-mat-rui-ro-gi-188261011090254849.chn" target="_blank" rel="noopener">CafeF</a></p>
<p><b>Tính giá trần, giá sàn:</b> trần = tham chiếu × 1,07 (làm tròn xuống theo bước giá), sàn = tham chiếu × 0,93 (làm tròn lên). Thử ngay bằng máy tính bên dưới.</p>
<div data-calc="band"></div>`
        },
        {
          h: "Các loại lệnh và khi nào dùng",
          html: `
<ul>
  <li><b>LO (lệnh giới hạn)</b>: bạn chọn giá; lệnh chỉ khớp ở giá đó hoặc tốt hơn. <i>Người mới nên dùng LO cho gần như mọi giao dịch</i>, vì không bao giờ bị khớp giá xấu, rủi ro duy nhất là không khớp.</li>
  <li><b>ATO / ATC</b>: khớp ở giá mở cửa / đóng cửa của phiên. Bạn không chọn được giá.</li>
  <li><b>MP (lệnh thị trường)</b>: khớp ngay với giá tốt nhất đang có. Nhanh, nhưng khi thị trường hoảng loạn có thể khớp ở giá rất xấu (trượt giá).</li>
  <li><b>Lệnh điều kiện</b> (dừng lỗ, chốt lời): do từng CTCK cung cấp, tự kích hoạt khi giá chạm mức bạn cài. Rất hữu ích nếu bạn không canh bảng giá cả ngày.</li>
</ul>
<div class="note">Mẹo: đặt lệnh mua LO ở gần mức giá mua tốt nhất đang chờ (bên trái độ sâu thị trường), thay vì mua đuổi ở giá bán. Chênh lệch giữa giá mua và giá bán tốt nhất (spread) là chi phí ngầm bạn tiết kiệm được.</div>`
        },
        {
          h: "Đọc bảng giá: ví dụ HHV phiên 16/12/2026",
          html: `
<table>
<thead><tr><th>Ô trên bảng giá</th><th>HHV</th><th>Cách hiểu</th></tr></thead>
<tbody>
<tr><td>Tham chiếu (vàng)</td><td>8,90</td><td>Giá đóng cửa phiên trước, mốc tính biên độ</td></tr>
<tr><td>Trần / Sàn (tím / xanh lam)</td><td>9,52 / 8,28</td><td>Giá cao nhất / thấp nhất được phép trong phiên (±7%)</td></tr>
<tr><td>Giá khớp</td><td>8,99 (+1,01%)</td><td>Giá giao dịch gần nhất. Xanh lá: cao hơn tham chiếu</td></tr>
<tr><td>Tổng khối lượng</td><td>1,05 triệu cổ</td><td>So với các phiên trước để biết dòng tiền mạnh hay yếu. Phiên này thấp hơn nhiều phiên trước</td></tr>
<tr><td>Dư mua / dư bán</td><td>20.500 / 148.500</td><td>Lệnh đang chờ khớp. Dư bán gấp 7 lần dư mua: bên bán áp đảo</td></tr>
<tr><td>Độ sâu thị trường</td><td>Mua 8,96–8,94 · Bán 8,99–9,01</td><td>3 mức giá chờ tốt nhất mỗi bên. 109.000 cổ chờ bán ở 9,00 là một "bức tường" khó vượt</td></tr>
</tbody></table>
<p class="small">Đơn vị giá trên bảng giá thường là nghìn đồng: 8,99 = 8.990 đồng/cổ phiếu.</p>
<div class="example"><div class="ex-tag">Kết luận từ bảng giá</div>
<p>Nếu muốn mua HHV, không nên mua đuổi ở 8,99–9,00. Đặt LO ở 8,95 (gần lượng mua đang chờ khá dày ở 8,95–8,94) và chấp nhận có thể không khớp.</p></div>`
        },
        {
          h: "Ngày không hưởng quyền và giá điều chỉnh",
          html: `
<p>Khi doanh nghiệp chia cổ tức, có hai ngày cần nhớ: <b>ngày đăng ký cuối cùng</b> (ai có tên trong danh sách cổ đông ngày này thì được nhận) và <b>ngày giao dịch không hưởng quyền (GDKHQ)</b>, thường trước đó 1 ngày làm việc. Mua từ ngày GDKHQ trở đi thì không được nhận đợt cổ tức đó.</p>
<p>Vào ngày GDKHQ, giá tham chiếu bị điều chỉnh giảm. Công thức gần đúng:</p>
<div class="formula">Giá điều chỉnh = (Giá trước GDKHQ − cổ tức tiền mỗi cổ phiếu) ÷ (1 + tỷ lệ cổ tức cổ phiếu)</div>
<div class="example"><div class="ex-tag">Ví dụ thực tế · BID, 8/12/2026</div>
<p>BIDV chia cổ tức bằng cổ phiếu tỷ lệ 100:17,9636, tức sở hữu 100 cổ được nhận thêm khoảng 18 cổ. Ngày GDKHQ là 8/12/2026, ngày đăng ký cuối cùng 9/12/2026.</p>
<p>Nếu giá trước đó khoảng 30.000 đồng, giá tham chiếu sau điều chỉnh khoảng 30.000 ÷ 1,18 ≈ 25.400 đồng. <b>Đây không phải lỗ</b>: số cổ phiếu của bạn tăng thêm khoảng 18%, bù lại phần giá giảm.</p>
<span class="src">Nguồn: <a href="https://thitruongtaichinhtiente.vn/bidv-chot-ngay-tra-co-tuc-bang-co-phieu-von-dieu-le-du-kien-tang-len-gan-91-800-ty-dong-87496.html" target="_blank" rel="noopener">Thị trường Tài chính Tiền tệ</a>, <a href="https://cafef.vn/ngay-mai-ngan-hang-lon-nhat-viet-nam-chot-quyen-tra-co-tuc-188261208103104645.chn" target="_blank" rel="noopener">CafeF</a></span></div>
<div data-calc="dividend"></div>`
        },
        {
          h: "Thực hành tuần 1",
          html: `
<ol>
  <li>Mở bảng giá trong app CTCK, chọn 3 mã (ví dụ một ngân hàng, một mã bán lẻ, một mã nhỏ).</li>
  <li>Trong 5 phiên liên tiếp, ghi lại 6 ô ở bảng trên cho mỗi mã.</li>
  <li>Mỗi phiên viết 1 câu: bên mua hay bên bán đang mạnh hơn, vì sao.</li>
  <li>Tìm một mã sắp chia cổ tức, tự tính giá tham chiếu ngày GDKHQ rồi so với giá thật hôm đó.</li>
</ol>`
        }
      ],
      quiz: [
        { q: "Một mã trên HOSE có giá tham chiếu 20.000 đồng. Giá trần và giá sàn khoảng bao nhiêu?",
          options: ["21.000 / 19.000", "21.400 / 18.600", "22.000 / 18.000", "23.000 / 17.000"], a: 1,
          explain: "Biên độ HOSE là ±7%: 20.000 × 1,07 = 21.400 và 20.000 × 0,93 = 18.600." },
        { q: "VN-Index giảm nhưng số mã tăng nhiều hơn hẳn số mã giảm. Cách hiểu hợp lý nhất là gì?",
          options: ["Toàn thị trường đang giảm mạnh", "Áp lực bán dồn vào một vài mã vốn hóa lớn", "Dữ liệu bị lỗi", "Khối ngoại đang mua ròng"], a: 1,
          explain: "VN-Index tính theo vốn hóa, nên vài mã lớn giảm có thể kéo chỉ số đỏ dù đa số cổ phiếu xanh. Đây là lý do luôn phải đọc độ rộng thị trường." },
        { q: "Bạn muốn chắc chắn không bị khớp ở giá xấu. Nên dùng loại lệnh nào?",
          options: ["MP", "ATO", "LO", "ATC"], a: 2,
          explain: "Lệnh LO chỉ khớp ở giá bạn đặt hoặc tốt hơn. MP, ATO, ATC đều không cho bạn chọn giá." },
        { q: "Bạn mua cổ phiếu ngày đúng ngày GDKHQ của đợt cổ tức. Bạn có được nhận cổ tức đợt đó không?",
          options: ["Có", "Không", "Chỉ nhận một nửa", "Có, nếu giữ đến ngày thanh toán"], a: 1,
          explain: "Mua từ ngày giao dịch không hưởng quyền trở đi thì không có tên trong danh sách cổ đông ngày đăng ký cuối cùng (do chu kỳ thanh toán), nên không nhận được đợt cổ tức đó." },
        { q: "Bảng giá cho thấy dư bán 150.000 cổ, dư mua 20.000 cổ, khối lượng phiên thấp. Nếu muốn mua, bạn nên làm gì?",
          options: ["Mua ngay bằng lệnh MP", "Đặt LO ở giá bán cao nhất để chắc khớp", "Đặt LO ở gần giá mua tốt nhất, chấp nhận có thể không khớp", "Dùng margin mua gấp đôi"], a: 2,
          explain: "Bên bán đang áp đảo và dòng tiền yếu, nên không cần mua đuổi. Đặt LO ở vùng giá thấp hơn, nếu giá không về thì bỏ qua." }
      ],
      sources: []
    },

    /* ───────────────────────── TUẦN 2–3 ───────────────────────── */
    {
      id: "tuan-2-3",
      week: "Tuần 2–3",
      title: "Đọc báo cáo tài chính",
      goal: "Đọc được ba báo cáo tài chính, biết dòng nào quan trọng, và tự làm phân tích ngang, phân tích dọc.",
      outcome: "Tự làm phân tích ngang 3 năm cho một doanh nghiệp",
      time: "8–10 giờ",
      sections: [
        {
          h: "Ba báo cáo trả lời ba câu hỏi",
          html: `
<table>
<thead><tr><th>Báo cáo</th><th>Trả lời câu hỏi</th><th>Dòng đọc đầu tiên</th><th>Dấu hiệu cảnh giác</th></tr></thead>
<tbody>
<tr><td><b>Kết quả kinh doanh</b> (KQKD)</td><td>Bán được bao nhiêu, lãi bao nhiêu?</td><td>Doanh thu thuần, lợi nhuận gộp, lợi nhuận sau thuế</td><td>Lợi nhuận tăng nhờ thu nhập khác, trong khi lợi nhuận từ bán hàng đi xuống</td></tr>
<tr><td><b>Cân đối kế toán</b> (CĐKT)</td><td>Có gì, nợ ai, của cổ đông bao nhiêu?</td><td>Tiền, phải thu, tồn kho, vay, vốn chủ sở hữu</td><td>Phải thu, tồn kho tăng nhanh hơn doanh thu; vay nợ tăng nhanh</td></tr>
<tr><td><b>Lưu chuyển tiền tệ</b> (LCTT)</td><td>Tiền thật vào ra ở đâu?</td><td>Dòng tiền từ hoạt động kinh doanh</td><td>Có lãi nhưng dòng tiền kinh doanh âm nhiều kỳ liền</td></tr>
</tbody></table>
<p>Một câu dễ nhớ: <b>lợi nhuận là ý kiến, tiền mặt là sự thật</b>. Lợi nhuận phụ thuộc nhiều vào cách ghi nhận kế toán, còn dòng tiền khó "làm đẹp" hơn.</p>`
        },
        {
          h: "Đọc báo cáo kết quả kinh doanh từ trên xuống",
          html: `
<table>
<thead><tr><th>Dòng</th><th>Ý nghĩa</th></tr></thead>
<tbody>
<tr><td>Doanh thu thuần</td><td>Tiền bán hàng sau khi trừ chiết khấu, hàng bán bị trả lại, thuế tiêu thụ đặc biệt...</td></tr>
<tr><td>Giá vốn hàng bán</td><td>Chi phí trực tiếp để làm ra sản phẩm đã bán (nguyên liệu, nhân công, khấu hao nhà máy)</td></tr>
<tr><td><b>Lợi nhuận gộp</b></td><td>= Doanh thu thuần − giá vốn. Cho thấy sức mạnh định giá</td></tr>
<tr><td>Doanh thu / chi phí tài chính</td><td>Lãi tiền gửi, cổ tức nhận được / chi phí lãi vay, lỗ tỷ giá</td></tr>
<tr><td>Chi phí bán hàng, quản lý doanh nghiệp</td><td>Quảng cáo, khuyến mãi, lương văn phòng...</td></tr>
<tr><td><b>Lợi nhuận thuần từ hoạt động kinh doanh</b></td><td>Lợi nhuận "cốt lõi" của doanh nghiệp</td></tr>
<tr><td>Thu nhập / chi phí khác</td><td>Khoản bất thường: thanh lý tài sản, phạt hợp đồng... Không lặp lại đều đặn</td></tr>
<tr><td><b>Lợi nhuận sau thuế</b> (LNST)</td><td>Sau khi trừ thuế thu nhập doanh nghiệp</td></tr>
<tr><td>LNST của cổ đông công ty mẹ</td><td>Phần thuộc về cổ đông của mã bạn mua (dùng để tính EPS)</td></tr>
</tbody></table>`
        },
        {
          h: "Bảng cân đối kế toán và lưu chuyển tiền tệ",
          html: `
<p><b>Cân đối kế toán</b> luôn đúng phương trình: <b>Tổng tài sản = Nợ phải trả + Vốn chủ sở hữu</b>.</p>
<ul>
  <li><b>Tài sản ngắn hạn</b>: tiền, đầu tư ngắn hạn (tiền gửi có kỳ hạn), phải thu khách hàng, hàng tồn kho.</li>
  <li><b>Tài sản dài hạn</b>: nhà xưởng, máy móc, đầu tư vào công ty liên kết.</li>
  <li><b>Nợ phải trả</b>: phải trả người bán, thuế phải nộp, <i>vay ngắn hạn và dài hạn</i> (phần nợ phải trả lãi).</li>
  <li><b>Vốn chủ sở hữu</b>: vốn góp, lợi nhuận chưa phân phối.</li>
</ul>
<p><b>Lưu chuyển tiền tệ</b> chia làm ba dòng:</p>
<ul>
  <li><b>Kinh doanh</b>: tiền thu từ bán hàng trừ tiền chi cho hoạt động. Nên dương và đi cùng chiều với lợi nhuận.</li>
  <li><b>Đầu tư</b>: mua sắm tài sản, góp vốn. Thường âm ở doanh nghiệp đang mở rộng.</li>
  <li><b>Tài chính</b>: vay, trả nợ, trả cổ tức, phát hành cổ phiếu.</li>
</ul>`
        },
        {
          h: "Đọc theo 5 bước",
          html: `
<ol>
  <li><b>Doanh thu</b> tăng hay giảm so với cùng kỳ? Tăng nhờ bán nhiều hơn hay nhờ tăng giá?</li>
  <li><b>Biên lợi nhuận gộp</b> đang rộng ra hay hẹp lại?</li>
  <li><b>Chi phí bán hàng và quản lý</b> tăng nhanh hơn hay chậm hơn doanh thu?</li>
  <li><b>Lợi nhuận từ hoạt động kinh doanh</b> so với lợi nhuận bất thường.</li>
  <li><b>So lợi nhuận sau thuế với dòng tiền kinh doanh</b>: trong dài hạn hai con số nên đi cùng chiều.</li>
</ol>
<div class="example"><div class="ex-tag">Ví dụ thực tế · SAB (Sabeco), 9 tháng 2026</div>
<ul>
  <li>Bước 1: doanh thu thuần hơn 20.029 tỷ đồng, tăng 5,13%. Nhưng doanh thu bia quý 3 tăng chủ yếu nhờ <b>tăng giá bán</b>, sản lượng gần như không đổi; riêng năm 2026 Sabeco tăng giá 3 lần (tháng 4, 5 và 10).</li>
  <li>Bước 2: biên lợi nhuận gộp duy trì trên 38%, rất cao so với ngành.</li>
  <li>Bước 3: quý 3, chi phí bán hàng tăng 10%, nhanh hơn doanh thu (+4%).</li>
  <li>Bước 4: LNST 9 tháng đạt 3.761 tỷ đồng (+8,9%), nhưng riêng quý 3 giảm 9,4% xuống 1.271,8 tỷ.</li>
</ul>
<p><b>Kết luận:</b> doanh nghiệp rất khỏe về biên lợi nhuận, nhưng tăng trưởng dựa vào tăng giá và chi phí bán hàng tăng nhanh, nên khó kỳ vọng lợi nhuận bứt phá.</p>
<span class="src">Nguồn: <a href="https://vcci.com.vn/tin-tuc/sabeco-nam-hon-18500-ty-tien-nhan-roi-thu-lai-ngan-hang-hang-tram-ty-dong" target="_blank" rel="noopener">VCCI</a>, <a href="https://theleader.vn/loi-nhuan-sabeco-tang-truong-kha-quan-d48351.html" target="_blank" rel="noopener">The Leader</a>, <a href="https://viettimes.vn/thach-thuc-cua-sabeco-sau-khi-do-hang-nghin-ty-dong-vao-quang-cao-post208934.html" target="_blank" rel="noopener">Viettimes</a></span></div>`
        },
        {
          h: "Phân tích ngang và phân tích dọc",
          html: `
<p><b>Phân tích ngang</b> so một khoản mục qua các kỳ:</p>
<div class="formula">Thay đổi % = (Kỳ này − Kỳ trước) ÷ Kỳ trước</div>
<p><b>Phân tích dọc</b> tính tỷ trọng của mỗi khoản mục, ví dụ chi phí bán hàng ÷ doanh thu, hay hàng tồn kho ÷ tổng tài sản. Phân tích dọc giúp so sánh hai công ty khác quy mô.</p>
<div class="note">Luôn so <b>cùng kỳ</b>: 9 tháng năm nay với 9 tháng năm trước. So 9 tháng với cả năm sẽ ra con số % sai lệch.</div>
<div class="example"><div class="ex-tag">Ví dụ phân tích dọc · SAB và BHN, 9 tháng 2026</div>
<table>
<thead><tr><th></th><th>SAB (Sabeco)</th><th>BHN (Habeco)</th></tr></thead>
<tbody>
<tr><td>Doanh thu thuần</td><td>20.029 tỷ</td><td>khoảng 7.585 tỷ</td></tr>
<tr><td>Lợi nhuận sau thuế</td><td>3.761 tỷ</td><td>khoảng 511 tỷ</td></tr>
<tr><td><b>Biên lãi ròng</b> (LNST ÷ doanh thu)</td><td><b>khoảng 18,8%</b></td><td><b>khoảng 6,7%</b></td></tr>
</tbody></table>
<p>Doanh thu SAB chỉ gấp khoảng 2,6 lần BHN, nhưng lợi nhuận gấp hơn 7 lần. Phân tích dọc cho thấy ngay chênh lệch hiệu quả mà con số tuyệt đối che mất.</p>
<span class="src">Nguồn: <a href="https://vnbusiness.vn/doanh-thu-tang-125-vi-sao-loi-nhuan-quy-iii-cua-habeco-giam-hon-17.html" target="_blank" rel="noopener">VnBusiness (BHN)</a>, <a href="https://vcci.com.vn/tin-tuc/sabeco-nam-hon-18500-ty-tien-nhan-roi-thu-lai-ngan-hang-hang-tram-ty-dong" target="_blank" rel="noopener">VCCI (SAB)</a></span></div>
<div data-calc="growth"></div>`
        },
        {
          h: "Thực hành tuần 2–3",
          html: `
<ol>
  <li>Tải báo cáo tài chính 3 năm gần nhất của một doanh nghiệp bạn quan tâm (website công ty, app CTCK hoặc trang dữ liệu như Vietstock, CafeF).</li>
  <li>Làm bảng phân tích ngang cho 10 khoản mục chính: doanh thu, lợi nhuận gộp, chi phí bán hàng, lợi nhuận thuần, LNST, tiền, phải thu, tồn kho, vay, vốn chủ.</li>
  <li>Làm phân tích dọc cho 4 tỷ lệ: biên gộp, chi phí bán hàng/doanh thu, biên ròng, vay/tổng tài sản.</li>
  <li>Viết 5 câu nhận xét theo 5 bước ở trên.</li>
</ol>`
        }
      ],
      quiz: [
        { q: "Doanh thu tăng 20%, phải thu khách hàng tăng 60%, dòng tiền kinh doanh âm. Điều này gợi ý gì?",
          options: ["Doanh nghiệp đang rất khỏe", "Doanh nghiệp có thể đang bán chịu nhiều để đẩy doanh thu nhưng chưa thu được tiền", "Doanh nghiệp đang trả nợ vay", "Không có gì đáng chú ý"], a: 1,
          explain: "Phải thu tăng nhanh hơn nhiều so với doanh thu và tiền không về là dấu hiệu chất lượng doanh thu kém. Cần xem tuổi nợ phải thu và dự phòng phải thu khó đòi." },
        { q: "Dòng nào trên báo cáo KQKD thể hiện lợi nhuận 'cốt lõi' tốt nhất?",
          options: ["Thu nhập khác", "Lợi nhuận thuần từ hoạt động kinh doanh", "Doanh thu tài chính", "Lợi nhuận sau thuế"], a: 1,
          explain: "Lợi nhuận thuần từ hoạt động kinh doanh loại trừ các khoản bất thường (thu nhập/chi phí khác), nên phản ánh sức kiếm tiền lặp lại của doanh nghiệp." },
        { q: "Doanh thu 9 tháng năm nay là 900 tỷ, 9 tháng năm trước là 750 tỷ. Tăng trưởng là bao nhiêu?",
          options: ["15%", "20%", "16,7%", "25%"], a: 1,
          explain: "(900 − 750) ÷ 750 = 0,2 = 20%. Nhớ chia cho kỳ trước, không chia cho kỳ này." },
        { q: "Vì sao phải so 9 tháng năm nay với 9 tháng năm trước, không so với cả năm trước?",
          options: ["Vì quy định kế toán bắt buộc", "Vì 9 tháng luôn nhỏ hơn 12 tháng nên phần trăm sẽ sai lệch", "Vì số liệu cả năm chưa kiểm toán", "Không có lý do, so cách nào cũng được"], a: 1,
          explain: "So khác độ dài kỳ sẽ luôn ra con số giảm giả tạo. Ngành có tính mùa vụ (như bia mùa Tết) càng cần so cùng kỳ." },
        { q: "SAB tăng doanh thu chủ yếu nhờ tăng giá bán, sản lượng gần như đứng yên. Điều này nghĩa là gì?",
          options: ["Tăng trưởng rất bền vững", "Doanh nghiệp có sức mạnh định giá, nhưng tăng trưởng nhờ giá khó kéo dài mãi", "Doanh nghiệp đang lỗ", "Không ảnh hưởng gì"], a: 1,
          explain: "Tăng được giá cho thấy thương hiệu mạnh, nhưng không thể tăng giá liên tục mà không mất khách. Tăng trưởng bền cần cả sản lượng." }
      ]
    },

    /* ───────────────────────── TUẦN 3–4 ───────────────────────── */
    {
      id: "tuan-3-4",
      week: "Tuần 3–4",
      title: "Chỉ số định giá và hiệu quả",
      goal: "Tự tính và hiểu EPS, P/E, P/B, ROE, ROA, biên lợi nhuận, đòn bẩy, tỷ suất cổ tức, và giải thích được vì sao một cổ phiếu rẻ.",
      outcome: "Tự tính EPS, P/E, P/B, ROE và giải thích vì sao một mã rẻ",
      time: "8–10 giờ",
      sections: [
        {
          h: "Nguyên tắc vàng: so với cái gì?",
          html: `
<p>Một chỉ số đứng một mình không nói được gì. P/E = 8 là rẻ hay đắt? Phải đặt cạnh ba thứ:</p>
<ol>
  <li><b>Lịch sử</b> của chính cổ phiếu đó (P/E trung bình 3–5 năm).</li>
  <li><b>Doanh nghiệp cùng ngành</b> (ngân hàng so với ngân hàng, bia so với bia).</li>
  <li><b>Tốc độ tăng lợi nhuận</b>: lợi nhuận tăng nhanh xứng đáng P/E cao hơn.</li>
</ol>
<div class="note">Cổ phiếu rẻ thường rẻ có lý do. Việc của bạn là tìm ra lý do đó và quyết định thị trường đang lo quá mức hay lo đúng.</div>`
        },
        {
          h: "Nhóm định giá: EPS, P/E, P/B",
          html: `
<div class="formula">EPS = LNST của cổ đông công ty mẹ ÷ số cổ phiếu đang lưu hành</div>
<div class="formula">P/E = Giá cổ phiếu ÷ EPS (4 quý gần nhất)</div>
<div class="formula">P/B = Giá cổ phiếu ÷ Giá trị sổ sách mỗi cổ phiếu (BVPS = Vốn chủ ÷ số cổ phiếu)</div>
<ul>
  <li><b>P/E</b> cho biết bạn trả bao nhiêu đồng cho 1 đồng lợi nhuận mỗi năm. P/E = 12 nghĩa là nếu lợi nhuận đứng yên, mất khoảng 12 năm để lợi nhuận "trả lại" giá mua.</li>
  <li><b>P/E trượt</b> (trailing) dùng EPS 4 quý đã qua; <b>P/E dự phóng</b> (forward) dùng EPS dự báo. Báo cáo CTCK hay dùng P/E dự phóng, nên hãy để ý.</li>
  <li><b>P/B</b> hợp với ngân hàng, bảo hiểm, chứng khoán (tài sản chủ yếu là tiền và tài sản tài chính). Kém ý nghĩa với công ty công nghệ, dịch vụ.</li>
  <li><b>Pha loãng</b>: phát hành thêm cổ phiếu làm EPS giảm dù lợi nhuận không đổi. Ví dụ BID chia cổ tức cổ phiếu khoảng 18% thì EPS giảm khoảng 15%.</li>
</ul>
<div class="example"><div class="ex-tag">Ví dụ thực tế · SAB, tháng 11/2026</div>
<p>SSI tính SAB đang có P/E dự phóng 2026 khoảng 12,3 lần, thấp hơn mức trung bình 5 năm khoảng 20 lần. Dù rẻ so với lịch sử, SSI vẫn khuyến nghị trung lập vì chưa có yếu tố hỗ trợ trong ngắn hạn.</p>
<p><b>Bài học:</b> rẻ so với lịch sử chưa đủ để giá tăng. Cần chất xúc tác (lợi nhuận bứt phá, dòng tiền mới...).</p>
<span class="src">Nguồn: <a href="https://stockbiz.vn/tin-tuc/sab-vi-sao-co-phieu-sab-chua-duoc-tai-dinh-gia-tro-lai/41745877" target="_blank" rel="noopener">Stockbiz</a></span></div>
<div data-calc="valuation"></div>`
        },
        {
          h: "Nhóm hiệu quả: ROE, ROA, biên lợi nhuận",
          html: `
<div class="formula">ROE = LNST ÷ Vốn chủ sở hữu bình quân</div>
<div class="formula">ROA = LNST ÷ Tổng tài sản bình quân</div>
<ul>
  <li><b>ROE</b>: mỗi 100 đồng vốn của cổ đông sinh ra bao nhiêu đồng lãi mỗi năm. Trên 15% là tốt với đa số ngành.</li>
  <li><b>ROA</b>: hiệu quả dùng toàn bộ tài sản. Ngân hàng thường chỉ 1–2% vì dùng đòn bẩy rất lớn.</li>
  <li><b>ROE cao nhờ vay nhiều</b> thì rủi ro hơn ROE cao nhờ biên lợi nhuận cao. Phân tách đơn giản: ROE = Biên lãi ròng × Vòng quay tài sản × Đòn bẩy (tổng tài sản ÷ vốn chủ).</li>
</ul>
<div class="example"><div class="ex-tag">Ví dụ thực tế · VCB, tháng 11/2026</div>
<p>ROE của Vietcombank giảm từ 24,4% năm 2022 xuống 17,5%. Thị trường vì thế không còn trả mức P/B trên 3 lần như trước: P/B lùi về khoảng 1,7 lần, thấp nhất hơn một thập kỷ.</p>
<p><b>Bài học:</b> ROE quyết định mức P/B hợp lý. ROE giảm thì P/B "xứng đáng" cũng giảm, dù doanh nghiệp vẫn lãi kỷ lục.</p>
<span class="src">Nguồn: <a href="https://vnbusiness.vn/loi-nhuan-lap-ky-luc-co-phieu-vietcombank-van-giam-gan-33.html" target="_blank" rel="noopener">VnBusiness</a></span></div>`
        },
        {
          h: "Nhóm sức khỏe tài chính và cổ tức",
          html: `
<table>
<thead><tr><th>Chỉ số</th><th>Công thức</th><th>Mức tham khảo</th></tr></thead>
<tbody>
<tr><td>Nợ vay / vốn chủ</td><td>(Vay ngắn hạn + vay dài hạn) ÷ vốn chủ</td><td>Trên 1 lần: xem kỹ khả năng trả lãi</td></tr>
<tr><td>Thanh toán hiện hành</td><td>Tài sản ngắn hạn ÷ nợ ngắn hạn</td><td>Dưới 1: dấu hiệu căng thẳng</td></tr>
<tr><td>Tỷ suất cổ tức</td><td>Cổ tức tiền mỗi năm ÷ giá cổ phiếu</td><td>So với lãi tiết kiệm; xem doanh nghiệp có duy trì được không</td></tr>
<tr><td>EV/EBITDA</td><td>(Vốn hóa + nợ vay − tiền) ÷ EBITDA</td><td>Dùng khi so doanh nghiệp có mức nợ khác nhau</td></tr>
</tbody></table>
<div class="example"><div class="ex-tag">Ví dụ thực tế · HHV và BID</div>
<ul>
  <li><b>HHV</b>: TCBS cho rằng P/E khoảng 7,4 lần là vùng hợp lý để tích lũy cho trung – dài hạn. Nhưng HHV là nhà thầu hạ tầng nợ vay nhiều, nên phải xem thêm nợ vay / vốn chủ và chi phí lãi vay trước khi coi là "rẻ".</li>
  <li><b>BID</b>: MBS tính cuối tháng 11/2026 BID có P/E khoảng 6,6 lần, P/B khoảng 1,13 lần, rẻ hơn VCB nhiều. Lý do nằm ở chất lượng tài sản (xem tuần 4).</li>
</ul>
<span class="src">Nguồn: <a href="https://thuonghieucongluan.com.vn/co-phieu-dang-chu-y-ngay-7-12-ngan-hang-va-thuy-san-don-ky-vong-tang-truong-a344504.html" target="_blank" rel="noopener">Thương hiệu &amp; Công luận</a>, <a href="https://diendandoanhnghiep.vn/dong-luc-moi-cho-co-phieu-bid-10188246.html" target="_blank" rel="noopener">Diễn đàn Doanh nghiệp</a></span></div>`
        },
        {
          h: "Thực hành tuần 3–4",
          html: `
<ol>
  <li>Với doanh nghiệp đã chọn ở tuần 2, tự tính EPS, P/E, P/B, ROE, biên gộp, nợ vay/vốn chủ cho 3 năm.</li>
  <li>So với số trên app hoặc báo cáo CTCK. Nếu lệch, tìm nguyên nhân: EPS 4 quý hay dự phóng? Có điều chỉnh pha loãng không?</li>
  <li>Chọn thêm 2 đối thủ cùng ngành, lập bảng so sánh 6 chỉ số.</li>
  <li>Viết một đoạn: mã nào rẻ nhất, và vì sao nó rẻ.</li>
</ol>`
        }
      ],
      quiz: [
        { q: "Cổ phiếu giá 30.000 đồng, EPS 4 quý gần nhất 2.500 đồng. P/E là bao nhiêu?",
          options: ["8", "12", "15", "0,083"], a: 1, explain: "P/E = 30.000 ÷ 2.500 = 12 lần." },
        { q: "Vốn chủ bình quân 10.000 tỷ, LNST 1.800 tỷ. ROE là bao nhiêu?",
          options: ["1,8%", "18%", "5,6%", "180%"], a: 1, explain: "ROE = 1.800 ÷ 10.000 = 18%, mức tốt với đa số ngành." },
        { q: "Cổ phiếu có P/E 6 trong khi cùng ngành khoảng 10. Hành động hợp lý nhất?",
          options: ["Mua ngay vì rẻ", "Tìm hiểu vì sao nó rẻ trước khi quyết định", "Bán khống", "Bỏ qua vì P/E thấp là xấu"], a: 1,
          explain: "P/E thấp có thể do lợi nhuận sắp giảm, nợ vay cao, rủi ro pháp lý... hoặc thị trường đang bỏ qua. Phải tìm ra lý do." },
        { q: "Doanh nghiệp phát hành thêm 20% cổ phiếu, lợi nhuận không đổi. EPS thay đổi thế nào?",
          options: ["Tăng 20%", "Không đổi", "Giảm khoảng 17%", "Giảm 20%"], a: 2,
          explain: "EPS mới = EPS cũ ÷ 1,2 ≈ 83% EPS cũ, tức giảm khoảng 17%. Đây là hiện tượng pha loãng." },
        { q: "Vì sao P/B của VCB giảm về khoảng 1,7 lần dù ngân hàng lãi kỷ lục?",
          options: ["Vì VCB thua lỗ", "Vì ROE giảm từ 24,4% xuống 17,5%, nên thị trường trả mức P/B thấp hơn", "Vì VCB bị hủy niêm yết", "Vì giá trị sổ sách giảm mạnh"], a: 1,
          explain: "Mức P/B hợp lý gắn chặt với ROE. ROE giảm thì nhà đầu tư không sẵn sàng trả nhiều lần giá trị sổ sách như trước." }
      ]
    },

    /* ───────────────────────── TUẦN 4 ───────────────────────── */
    {
      id: "tuan-4",
      week: "Tuần 4",
      title: "Chỉ số riêng cho cổ phiếu ngân hàng",
      goal: "Đọc được NIM, nợ xấu, nợ nhóm 2, tỷ lệ bao phủ, CASA, CAR, và nhận ra khi nào lợi nhuận ngân hàng 'đẹp' nhờ trích lập ít.",
      outcome: "Xếp hạng 4 ngân hàng theo nợ xấu, tỷ lệ bao phủ, CASA",
      time: "4–5 giờ",
      sections: [
        {
          h: "Vì sao ngân hàng cần chỉ số riêng",
          html: `
<p>Ngân hàng kinh doanh bằng tiền gửi của khách hàng và dùng đòn bẩy rất lớn (vốn chủ thường chỉ 7–10% tổng tài sản). Vì vậy câu hỏi quan trọng nhất không phải "lãi bao nhiêu" mà là <b>"lãi đó có bền không, và nếu khách vay không trả nợ thì có đủ đệm không"</b>.</p>
<p>Lợi nhuận ngân hàng có thể "đẹp" lên chỉ nhờ <b>giảm trích lập dự phòng</b>. Đây là điểm bạn phải kiểm tra đầu tiên.</p>`
        },
        {
          h: "Bảy chỉ số cần đọc",
          html: `
<table>
<thead><tr><th>Chỉ số</th><th>Cách tính</th><th>Ý nghĩa</th><th>Tốt khi</th></tr></thead>
<tbody>
<tr><td>NIM</td><td>Thu nhập lãi thuần ÷ tài sản sinh lãi bình quân</td><td>Biên lãi giữa cho vay và huy động</td><td>Cao và ổn định</td></tr>
<tr><td>Tỷ lệ nợ xấu</td><td>Nợ nhóm 3–5 ÷ tổng dư nợ</td><td>Phần cho vay có nguy cơ mất vốn</td><td>Thấp, không tăng liên tục</td></tr>
<tr><td>Nợ nhóm 2</td><td>Nợ cần chú ý ÷ tổng dư nợ</td><td>"Phòng chờ" của nợ xấu</td><td>Không tăng nhiều quý liền</td></tr>
<tr><td>Tỷ lệ bao phủ nợ xấu</td><td>Dự phòng đã trích ÷ nợ xấu</td><td>"Đệm" để hấp thụ nợ xấu</td><td>Trên 100%</td></tr>
<tr><td>CASA</td><td>Tiền gửi không kỳ hạn ÷ tổng tiền gửi</td><td>Nguồn vốn giá rẻ</td><td>Cao</td></tr>
<tr><td>CAR</td><td>Vốn tự có ÷ tài sản có rủi ro</td><td>Khả năng chịu lỗ, dư địa cho vay thêm</td><td>Cao hơn mức tối thiểu NHNN</td></tr>
<tr><td>Chi phí dự phòng</td><td>Khoản trích trên KQKD</td><td>Trừ thẳng vào lợi nhuận</td><td>Phù hợp với diễn biến nợ xấu</td></tr>
</tbody></table>`
        },
        {
          h: "So sánh thực tế: BID và VCB, quý 3/2026",
          html: `
<table>
<thead><tr><th>Chỉ số</th><th>BID</th><th>VCB</th></tr></thead>
<tbody>
<tr><td>Tỷ lệ nợ xấu</td><td>1,85% (nợ xấu tăng khoảng 36% từ đầu năm)</td><td>khoảng 0,71%</td></tr>
<tr><td>Tỷ lệ bao phủ nợ xấu</td><td>73,4%</td><td>khoảng 243%</td></tr>
<tr><td>CASA</td><td>19,9%</td><td>khoảng 32%</td></tr>
<tr><td>Chi phí dự phòng quý 3</td><td>Giảm 25%, giúp lợi nhuận tăng</td><td>Tăng mạnh do trích khoảng 5.000 tỷ cho trái phiếu doanh nghiệp</td></tr>
<tr><td>P/B (cuối tháng 11)</td><td>khoảng 1,1 lần</td><td>khoảng 1,7 lần</td></tr>
</tbody></table>
<div class="example"><div class="ex-tag">Cách đọc bảng</div>
<ul>
  <li>BID rẻ hơn (P/B 1,1) <b>vì rủi ro cao hơn</b>: nợ xấu tăng nhanh, đệm dự phòng chỉ 73%, và lợi nhuận quý 3 được đẩy lên nhờ trích lập ít.</li>
  <li>VCB đắt hơn nhưng chủ động "dọn rủi ro": trích mạnh cho trái phiếu, bao phủ hơn 240%. Nếu không phát sinh thêm thiệt hại, áp lực dự phòng các quý sau sẽ giảm.</li>
  <li>Khi đọc tin "ngân hàng X lãi kỷ lục", hãy mở ngay dòng chi phí dự phòng và tỷ lệ bao phủ.</li>
</ul>
<span class="src">Nguồn: <a href="https://cafef.vn/loi-nhuan-no-xau-tien-gui-khach-hang-cua-ngan-hang-lon-nhat-viet-nam-188261102142820871.chn" target="_blank" rel="noopener">CafeF (BIDV)</a>, <a href="https://24hmoney.vn/news/vcb-da-giau-5-000-ty-dong-loi-nhuan-nhu-the-nao-c30a2854093.html" target="_blank" rel="noopener">24HMoney (VCB trích lập)</a>, <a href="https://24hmoney.vn/news/vcb-co-gi-ky-vong-cho-cuoi-2026-c30a2863625.html" target="_blank" rel="noopener">24HMoney (VCB cuối 2026)</a>, <a href="https://vnbusiness.vn/loi-nhuan-lap-ky-luc-co-phieu-vietcombank-van-giam-gan-33.html" target="_blank" rel="noopener">VnBusiness</a></span></div>`
        },
        {
          h: "Thực hành tuần 4",
          html: `
<ol>
  <li>Chọn thêm 2 ngân hàng (ví dụ MBB, TCB). Lấy số liệu 4 quý gần nhất từ báo cáo tài chính hoặc báo cáo phân tích.</li>
  <li>Lập bảng 7 chỉ số cho cả 4 ngân hàng (BID, VCB và 2 ngân hàng mới).</li>
  <li>Xếp hạng 4 ngân hàng theo mức an toàn, rồi đặt cạnh P/B: ngân hàng nào "rẻ đúng giá", ngân hàng nào "rẻ vì rủi ro"?</li>
</ol>`
        }
      ],
      quiz: [
        { q: "Ngân hàng A: nợ xấu 2%, bao phủ 60%. Ngân hàng B: nợ xấu 1%, bao phủ 200%. Ngân hàng nào an toàn hơn?",
          options: ["A", "B", "Như nhau", "Không đủ thông tin để so"], a: 1,
          explain: "B có nợ xấu thấp hơn và dự phòng đã trích gấp đôi nợ xấu. A còn phải trích thêm dự phòng, sẽ ăn vào lợi nhuận sau này." },
        { q: "Lợi nhuận quý của một ngân hàng tăng 39%, trong khi chi phí dự phòng giảm 25% và nợ xấu tăng. Nên đánh giá thế nào?",
          options: ["Kết quả rất tốt, nên mua ngay", "Một phần lợi nhuận đến từ việc trích lập ít đi, chất lượng lợi nhuận đáng ngờ", "Chi phí dự phòng không liên quan đến lợi nhuận", "Nợ xấu tăng là bình thường, không cần quan tâm"], a: 1,
          explain: "Giảm trích lập khi nợ xấu tăng giúp lợi nhuận đẹp ngắn hạn, nhưng nếu nợ xấu tiếp tục tăng thì ngân hàng phải trích lại, lợi nhuận các quý sau sẽ chậm đi." },
        { q: "CASA cao có lợi gì cho ngân hàng?",
          options: ["Nợ xấu thấp hơn", "Nguồn vốn rẻ hơn, giúp NIM cao hơn", "Được phép cho vay không giới hạn", "Không có lợi gì"], a: 1,
          explain: "Tiền gửi không kỳ hạn trả lãi rất thấp, nên ngân hàng có CASA cao huy động vốn rẻ hơn và giữ được biên lãi (NIM) tốt hơn." },
        { q: "Nợ nhóm 2 tăng ba quý liên tiếp là tín hiệu gì?",
          options: ["Tốt, vì nợ xấu chưa tăng", "Cảnh báo sớm: nợ nhóm 2 có thể chuyển thành nợ xấu", "Không liên quan đến rủi ro", "Ngân hàng đang tăng vốn"], a: 1,
          explain: "Nợ nhóm 2 là nợ cần chú ý, thường là 'phòng chờ' của nợ xấu. Theo dõi chỉ số này giúp nhìn trước rủi ro." },
        { q: "Với cổ phiếu ngân hàng, chỉ số định giá nào thường được dùng nhiều nhất?",
          options: ["EV/EBITDA", "P/B", "Biên lợi nhuận gộp", "Vòng quay hàng tồn kho"], a: 1,
          explain: "Tài sản ngân hàng chủ yếu là tài sản tài chính, nên giá trị sổ sách phản ánh khá sát giá trị, và P/B (đọc cùng ROE) là thước đo phổ biến nhất." }
      ]
    },

    /* ───────────────────────── TUẦN 5 ───────────────────────── */
    {
      id: "tuan-5",
      week: "Tuần 5",
      title: "Phân tích kỹ thuật cơ bản",
      goal: "Đọc được nến, khối lượng, hỗ trợ/kháng cự, MA, RSI, MACD, và dùng chúng để chọn thời điểm và đặt mức cắt lỗ.",
      outcome: "Vẽ được hỗ trợ, kháng cự; đọc MA, RSI và khối lượng",
      time: "5–6 giờ",
      sections: [
        {
          h: "Phân tích kỹ thuật dùng để làm gì",
          html: `
<p>Phân tích cơ bản (tuần 2–4) giúp chọn <b>mua cổ phiếu nào</b>. Phân tích kỹ thuật giúp chọn <b>mua lúc nào</b> và <b>đặt cắt lỗ ở đâu</b>.</p>
<div class="note">Đừng dùng biểu đồ để thay cho việc đọc báo cáo tài chính. Biểu đồ cho biết người khác đang làm gì, không cho biết doanh nghiệp tốt hay xấu.</div>`
        },
        {
          h: "Bảy công cụ cơ bản",
          html: `
<table>
<thead><tr><th>Công cụ</th><th>Đọc thế nào</th><th>Lưu ý</th></tr></thead>
<tbody>
<tr><td>Nến Nhật (O, H, L, C)</td><td>Mỗi nến = giá mở cửa, cao nhất, thấp nhất, đóng cửa của một phiên. Nến xanh: đóng cửa cao hơn mở cửa; nến đỏ: ngược lại</td><td>Bóng nến dài = giá bị đẩy đi rồi quay lại, cho thấy giằng co</td></tr>
<tr><td>Khối lượng</td><td>Số cổ phiếu khớp trong phiên</td><td>Giá tăng kèm khối lượng tăng đáng tin hơn giá tăng khi khối lượng thấp</td></tr>
<tr><td>Hỗ trợ / kháng cự</td><td>Hỗ trợ: vùng giá nhiều lần bật lên. Kháng cự: vùng giá nhiều lần bị đẩy xuống</td><td>Là vùng, không phải một con số chính xác</td></tr>
<tr><td>MA20 / MA50 / MA200</td><td>Giá trung bình 20, 50, 200 phiên</td><td>Giá trên MA200 thường là xu hướng dài hạn tăng; dưới MA20 là ngắn hạn yếu</td></tr>
<tr><td>RSI (14)</td><td>Thang 0–100 đo đà tăng/giảm</td><td>Trên 70: tăng nóng; dưới 30: giảm quá đà. Trong xu hướng mạnh có thể ở vùng này rất lâu</td></tr>
<tr><td>MACD</td><td>Hiệu hai đường trung bình (12 và 26 phiên) so với đường tín hiệu</td><td>Cắt lên: đà tăng mạnh dần; cắt xuống: ngược lại. Thường chậm hơn giá</td></tr>
<tr><td>Độ sâu thị trường</td><td>Lệnh chờ ở 3 mức giá tốt nhất mỗi bên</td><td>Một mức có lệnh chờ bán rất lớn thường là kháng cự ngắn hạn</td></tr>
</tbody></table>`
        },
        {
          h: "Ví dụ: đọc biểu đồ HHV (tháng 7–12/2026)",
          html: `
<div class="example"><div class="ex-tag">Ví dụ thực tế · HHV</div>
<ul>
  <li><b>Xu hướng:</b> giá giảm từ khoảng 11,3 (tháng 7) về khoảng 8,6 (tháng 10), hồi lên gần 10 (tháng 11), rồi quay về 8,7–9,0 trong tháng 12. Các đỉnh sau thấp hơn đỉnh trước, nên xu hướng trung hạn vẫn giảm.</li>
  <li><b>Hỗ trợ:</b> vùng 8,6–8,7, nơi giá đã bật lên ở tháng 10 và nhiều lần trong tháng 12.</li>
  <li><b>Kháng cự:</b> 9,00 (109.000 cổ chờ bán trên độ sâu thị trường ngày 16/12), sau đó là vùng 9,5 và 10,0.</li>
  <li><b>Khối lượng:</b> phiên 16/12 chỉ khoảng 1,05 triệu cổ, thấp hơn nhiều phiên trước, nên nhịp tăng nhẹ hôm đó chưa đáng tin.</li>
</ul>
<p><b>Kết luận kỹ thuật:</b> nếu mua thì mua gần hỗ trợ, đặt cắt lỗ ngay dưới hỗ trợ (khoảng 8,55), chốt lời trước kháng cự (khoảng 9,50).</p></div>
<div class="example"><div class="ex-tag">Ví dụ thực tế · VN-Index giữa tháng 12/2026</div>
<p>Các công ty chứng khoán cho rằng VN-Index đang giằng co, bị chặn dưới đường MA20 quanh 1.667 điểm. Kafi khuyên duy trì tỷ trọng tiền mặt cao, hạn chế giải ngân khi chỉ số chưa vượt vùng 1.660–1.670.</p>
<span class="src">Nguồn: <a href="https://www.tinnhanhchungkhoan.vn/nhan-dinh-thi-truong-phien-giao-dich-ngay-1712-cho-doi-dong-tien-quay-tro-lai-post403338.html" target="_blank" rel="noopener">Đầu tư Chứng khoán</a></span></div>`
        },
        {
          h: "Thực hành tuần 5",
          html: `
<ol>
  <li>Trên app, bật MA20, MA200, RSI và khối lượng cho 3 mã.</li>
  <li>Với mỗi mã, tự vẽ một đường hỗ trợ và một đường kháng cự.</li>
  <li>Viết 3 câu: xu hướng gì, hỗ trợ ở đâu, kháng cự ở đâu.</li>
  <li>Một tuần sau, xem lại mình đúng hay sai, và ghi lại vì sao.</li>
</ol>`
        }
      ],
      quiz: [
        { q: "Giá tăng mạnh nhưng khối lượng thấp hơn trung bình. Điều này cho thấy gì?",
          options: ["Đà tăng rất chắc chắn", "Đà tăng chưa đáng tin vì thiếu dòng tiền xác nhận", "Sắp giảm sàn", "Không có ý nghĩa gì"], a: 1,
          explain: "Một nhịp tăng đáng tin thường đi kèm khối lượng tăng. Khối lượng thấp cho thấy ít người tham gia, đà tăng dễ hụt hơi." },
        { q: "RSI của một cổ phiếu là 78. Cách hiểu đúng là gì?",
          options: ["Cổ phiếu đang giảm quá đà", "Cổ phiếu đang tăng nóng, rủi ro điều chỉnh cao hơn, nhưng chưa chắc giảm ngay", "Phải bán ngay lập tức", "Cổ phiếu chắc chắn sẽ tăng tiếp"], a: 1,
          explain: "RSI trên 70 là vùng tăng nóng. Trong xu hướng mạnh RSI có thể ở đây khá lâu, nên đây là cảnh báo, không phải lệnh bán." },
        { q: "Nên đặt mức cắt lỗ ở đâu khi mua gần vùng hỗ trợ 8,6–8,7?",
          options: ["Ngay trên hỗ trợ, ở 8,8", "Ngay dưới hỗ trợ, khoảng 8,55", "Ở giá sàn của phiên", "Không cần cắt lỗ"], a: 1,
          explain: "Nếu giá thủng vùng hỗ trợ thì lý do mua đã sai. Đặt cắt lỗ ngay dưới hỗ trợ để thoát sớm khi điều đó xảy ra." },
        { q: "Phân tích kỹ thuật phù hợp nhất để trả lời câu hỏi nào?",
          options: ["Doanh nghiệp có lãi không?", "Nên mua cổ phiếu nào?", "Nên mua lúc nào và cắt lỗ ở đâu?", "Ban lãnh đạo có tốt không?"], a: 2,
          explain: "Biểu đồ giúp chọn thời điểm và quản trị rủi ro. Việc chọn doanh nghiệp tốt thuộc về phân tích cơ bản." }
      ]
    },

    /* ───────────────────────── TUẦN 6 ───────────────────────── */
    {
      id: "tuan-6",
      week: "Tuần 6",
      title: "Quản trị rủi ro và tính lãi lỗ",
      goal: "Trước mỗi lệnh, biết chính xác lãi bao nhiêu nếu đúng, lỗ bao nhiêu nếu sai, và lỗ tối đa nếu thị trường xấu.",
      outcome: "Tính lãi/lỗ sau phí cho 5 kịch bản trước mỗi lệnh",
      time: "4–5 giờ",
      sections: [
        {
          h: "Công thức lãi lỗ thật",
          html: `
<div class="formula">Lãi ròng = Giá bán × KL × (1 − phí bán − thuế) − Giá mua × KL × (1 + phí mua)</div>
<div class="formula">Giá hòa vốn = Giá mua × (1 + phí mua) ÷ (1 − phí bán − thuế)</div>
<p>Với phí 0,15% mỗi chiều và thuế bán 0,1%, giá hòa vốn cao hơn giá mua khoảng 0,4%. Nghĩa là giá đứng yên thì bạn vẫn lỗ phí.</p>
<div data-calc="pnl"></div>`
        },
        {
          h: "Ví dụ: kế hoạch 200 cổ HHV mua ở 8,95",
          html: `
<div class="example"><div class="ex-tag">Năm kịch bản phải tính trước khi mua</div>
<table>
<thead><tr><th>Kịch bản</th><th>Giá bán</th><th>Lãi/lỗ sau phí và thuế</th></tr></thead>
<tbody>
<tr><td>Chốt lời</td><td>9,50</td><td>khoảng +102.600 đ (+5,7%)</td></tr>
<tr><td>Hòa vốn</td><td>khoảng 8,99</td><td>khoảng 0 đ</td></tr>
<tr><td>Cắt lỗ đúng kế hoạch</td><td>8,55</td><td>khoảng −87.000 đ (−4,9%)</td></tr>
<tr><td>Cắt lỗ bị trượt giá</td><td>8,40</td><td>khoảng −117.000 đ</td></tr>
<tr><td>Giảm sàn, không bán được ngay</td><td>khoảng 7,97</td><td>khoảng −203.000 đ (−11%)</td></tr>
</tbody></table>
<p>Nếu bạn không chấp nhận được dòng cuối, hãy giảm khối lượng hoặc không mua.</p></div>
<div data-calc="plan"></div>`
        },
        {
          h: "Năm quy tắc quản trị rủi ro",
          html: `
<ol>
  <li><b>Tỷ lệ lãi/rủi ro nên từ 1,5 trở lên</b>: mức lãi kỳ vọng phải lớn hơn rõ rệt so với mức lỗ chấp nhận. Ví dụ HHV: 102.600 ÷ 87.000 ≈ 1,2, tức chỉ hơn 1 một chút. Muốn cải thiện, hãy chờ mua thấp hơn (gần 8,7) hoặc chỉ vào lệnh khi có dư địa lên 10,0.</li>
  <li><b>Đặt cắt lỗ trước khi mua</b>, theo giá đóng cửa, ngay dưới vùng hỗ trợ. Chạm thì bán, không chờ gỡ, không mua thêm để bình quân giá.</li>
  <li><b>Rủi ro mỗi lệnh không quá 1–2% tổng vốn đầu tư.</b> Dùng máy tính phân bổ vốn bên dưới để biết nên mua bao nhiêu cổ.</li>
  <li><b>Đa dạng hóa</b>: không dồn hết vào một mã hoặc một ngành. Với vốn nhỏ, chứng chỉ quỹ ETF như FUEVN100 (mô phỏng VN100, phí quản lý khoảng 0,67%/năm) là cách đa dạng hóa đơn giản nhất.</li>
  <li><b>Không dùng margin</b> khi còn đang học.</li>
</ol>
<p class="src">Nguồn ETF: <a href="https://in.tradingview.com/symbols/HOSE-FUEVN100/analysis" target="_blank" rel="noopener">TradingView</a></p>
<div data-calc="sizing"></div>`
        },
        {
          h: "Trượt giá",
          html: `
<ul>
  <li>Lệnh LO không bị trượt giá, chỉ có rủi ro không khớp.</li>
  <li>Lệnh cắt lỗ dễ bị trượt nhất, nhất là khi có tin xấu và giá mở cửa giảm mạnh. Khi cần bán gấp, đặt LO thấp hơn giá hiện tại 1–2 bước giá, thay vì dùng MP.</li>
  <li>Khối lượng nhỏ (vài trăm cổ) gần như không tự đẩy giá. Trượt giá chỉ thực sự lớn khi bạn giao dịch hàng chục nghìn cổ ở mã thanh khoản thấp.</li>
</ul>`
        },
        {
          h: "Thực hành tuần 6",
          html: `
<p>Với mỗi lệnh bạn định đặt, dùng các máy tính trên trang này để tính đủ 5 kịch bản như bảng HHV, rồi ghi vào <a href="#nhat-ky">Nhật ký giao dịch</a> trước khi bấm mua.</p>`
        }
      ],
      quiz: [
        { q: "Mua 100 cổ giá 20.000, bán ở 21.000, phí 0,15% mỗi chiều, thuế bán 0,1%. Lãi ròng khoảng bao nhiêu?",
          options: ["100.000 đ", "khoảng 91.750 đ", "khoảng 96.000 đ", "khoảng 85.000 đ"], a: 1,
          explain: "Vốn = 2.000.000 + 3.000 phí = 2.003.000. Thu về = 2.100.000 × 0,9975 = 2.094.750. Lãi ròng = 91.750 đ." },
        { q: "Kế hoạch: chốt lời +6%, cắt lỗ −8%. Tỷ lệ lãi/rủi ro là bao nhiêu và có ổn không?",
          options: ["0,75 — không ổn, lỗ khi sai lớn hơn lãi khi đúng", "1,33 — tốt", "6 — rất tốt", "Không tính được"], a: 0,
          explain: "6 ÷ 8 = 0,75. Bạn phải đúng rất nhiều lần mới có lãi. Nên kéo cắt lỗ gần hơn hoặc đặt mục tiêu xa hơn." },
        { q: "Giá chạm mức cắt lỗ. Bạn nên làm gì?",
          options: ["Mua thêm để bình quân giá", "Chờ gỡ vì doanh nghiệp vẫn tốt", "Bán theo kế hoạch", "Chuyển sang margin"], a: 2,
          explain: "Mức cắt lỗ được đặt khi bạn còn bình tĩnh. Khi giá chạm là lúc lý do mua đã sai; giữ kỷ luật quan trọng hơn hy vọng." },
        { q: "Tổng vốn 10 triệu, chấp nhận rủi ro 2% mỗi lệnh. Mua ở 20.000, cắt lỗ ở 19.000. Tối đa mua bao nhiêu cổ?",
          options: ["100 cổ", "200 cổ", "500 cổ", "1.000 cổ"], a: 1,
          explain: "Rủi ro tối đa = 2% × 10 triệu = 200.000 đ. Mỗi cổ có thể lỗ khoảng 1.000 đ, nên tối đa khoảng 200 cổ (chưa tính phí)." },
        { q: "Loại lệnh nào không bao giờ bị trượt giá?",
          options: ["MP", "ATO", "LO", "ATC"], a: 2, explain: "LO chỉ khớp ở giá bạn đặt hoặc tốt hơn; rủi ro duy nhất là không khớp." }
      ]
    },

    /* ───────────────────────── TUẦN 7–8 ───────────────────────── */
    {
      id: "tuan-7-8",
      week: "Tuần 7–8",
      title: "Thực hành có kỷ luật",
      goal: "Ghép mọi thứ lại: danh sách theo dõi, đọc báo cáo CTCK có phản biện, đặt lệnh nhỏ theo checklist và ghi nhật ký.",
      outcome: "Theo dõi 5–10 mã, 1–2 lệnh nhỏ theo checklist, nhật ký đầy đủ",
      time: "2 tuần, mỗi ngày 30–45 phút",
      sections: [
        {
          h: "Đọc báo cáo phân tích của công ty chứng khoán",
          html: `
<p>Mỗi báo cáo có năm phần cần đọc: <b>khuyến nghị</b> (Mua, Khả quan, Nắm giữ, Theo dõi, Bán), <b>giá mục tiêu</b> và mức tăng kỳ vọng (upside), <b>phương pháp định giá</b> (P/E, P/B, DCF), <b>giả định dự báo</b> (doanh thu, biên lợi nhuận, lãi suất), và <b>ngày phát hành</b>.</p>
<div class="example"><div class="ex-tag">Ví dụ thực tế · giá mục tiêu không phải lời hứa</div>
<ul>
  <li><b>POW</b>: ngày 28/8/2026, SHS khuyến nghị tăng tỷ trọng với giá mục tiêu 18.000 đồng khi giá là 13.150. Đến giữa tháng 12, giá vẫn quanh 12.800, thậm chí thấp hơn lúc ra báo cáo.</li>
  <li><b>CTD</b>: các CTCK dự báo lợi nhuận 2027 của Coteccons chênh nhau từ 856 đến 1.103 tỷ đồng. Khoảng chênh này chính là mức bất định của dự báo.</li>
  <li><b>Ngành xây dựng</b>: 11 tháng 2026 giải ngân đầu tư công tăng 46%, nhưng bình quân 8 cổ phiếu xây lắp vẫn giảm 32,5% từ đầu năm. Tin tốt cho ngành chưa chắc là tin tốt cho giá cổ phiếu, vì lợi nhuận còn phụ thuộc chi phí vật liệu và lãi vay.</li>
</ul>
<span class="src">Nguồn: <a href="https://s3-storage.shs.com.vn/shs-website/POW_Bao_cao_doanh_nghiep_42668e3be8.pdf" target="_blank" rel="noopener">SHS</a>, <a href="https://elibook.vn/2026/12/09/xay-lap-2027-von-dau-tu-cong-tang-66-gia-vat-lieu-ha-nhiet-vi-sao-co-phieu-ha-tang-van-nam-day-52-tuan/" target="_blank" rel="noopener">Elibook</a></span></div>
<ul>
  <li>So sánh nhiều CTCK cùng lúc, không tin một nguồn.</li>
  <li>Đọc phần rủi ro kỹ hơn phần luận điểm đầu tư.</li>
  <li>Kiểm tra ngày báo cáo: giá mục tiêu ra 3 tháng trước có thể đã bị hạ.</li>
</ul>`
        },
        {
          h: "Kế hoạch hai tuần",
          html: `
<ol>
  <li>Lập danh sách theo dõi 5–10 mã thuộc 2–3 ngành khác nhau.</li>
  <li>Với mỗi mã, viết một trang: doanh nghiệp kiếm tiền thế nào, 6 chỉ số chính, hỗ trợ/kháng cự, 2 rủi ro lớn nhất.</li>
  <li>Chọn 1–2 mã tốt nhất theo <a href="#checklist">checklist</a>, đặt lệnh nhỏ với mức chốt lời và cắt lỗ đã tính sẵn.</li>
  <li>Cuối tuần 8, đọc lại <a href="#nhat-ky">nhật ký</a>: quyết định nào đúng vì phân tích tốt, quyết định nào đúng chỉ vì may mắn.</li>
</ol>`
        },
        {
          h: "Bảy sai lầm phổ biến của người mới",
          html: `
<ol>
  <li><b>Mua đuổi</b> sau nhiều phiên tăng nóng.</li>
  <li><b>Nghe tin đồn</b> trên mạng xã hội thay vì tự đọc số liệu.</li>
  <li><b>Dồn hết tiền</b> vào một mã.</li>
  <li><b>Không cắt lỗ</b>, rồi mua thêm để "bình quân giá xuống".</li>
  <li><b>Dùng margin</b> khi chưa có kinh nghiệm.</li>
  <li><b>Giao dịch quá nhiều</b>: phí và thuế ăn mòn lợi nhuận, nhất là với vốn nhỏ.</li>
  <li><b>Không ghi nhật ký</b>, nên lặp lại cùng một lỗi.</li>
</ol>`
        }
      ],
      quiz: [
        { q: "Một báo cáo 4 tháng trước đặt giá mục tiêu cao hơn giá hiện tại 40%. Bạn nên làm gì?",
          options: ["Mua ngay vì upside lớn", "Kiểm tra báo cáo mới hơn và lý do giá chưa tăng", "Bỏ qua mọi báo cáo phân tích", "Mua margin để tối đa lợi nhuận"], a: 1,
          explain: "Giá mục tiêu được điều chỉnh liên tục. Giá không tăng sau nhiều tháng có thể do giả định đã thay đổi; cần xem báo cáo cập nhật và lý do." },
        { q: "Giải ngân đầu tư công tăng mạnh nhưng cổ phiếu xây dựng vẫn giảm. Giải thích hợp lý nhất?",
          options: ["Thị trường sai hoàn toàn", "Lợi nhuận doanh nghiệp bị ăn mòn bởi chi phí vật liệu và lãi vay, giá cổ phiếu đi theo lợi nhuận", "Đầu tư công không liên quan đến ngành xây dựng", "Do số liệu giải ngân sai"], a: 1,
          explain: "Doanh thu tăng chưa đủ. Nếu biên lợi nhuận bị ép bởi chi phí đầu vào và lãi vay, lợi nhuận không tăng, giá cổ phiếu cũng không tăng." },
        { q: "Trong các hành động sau, đâu là sai lầm phổ biến?",
          options: ["Ghi nhật ký giao dịch", "Đặt cắt lỗ trước khi mua", "Mua thêm khi giá chạm mức cắt lỗ để bình quân giá", "So sánh nhiều báo cáo CTCK"], a: 2,
          explain: "Bình quân giá xuống khi đã chạm cắt lỗ là cách biến một khoản lỗ nhỏ thành khoản lỗ lớn." }
      ]
    }
  ],

  checklist: [
    "Tôi hiểu doanh nghiệp kiếm tiền từ đâu, và giải thích được trong 2 câu.",
    "Doanh thu và lợi nhuận từ hoạt động kinh doanh tăng trong 4 quý gần nhất so với cùng kỳ.",
    "Dòng tiền kinh doanh dương, đi cùng chiều với lợi nhuận.",
    "Nợ vay / vốn chủ ở mức chấp nhận được (với ngân hàng: nợ xấu và tỷ lệ bao phủ ổn).",
    "P/E, P/B thấp hơn trung bình lịch sử hoặc cùng ngành, và tôi biết vì sao nó rẻ.",
    "Giá đang ở gần vùng hỗ trợ, không mua đuổi sau nhiều phiên tăng nóng.",
    "Thanh khoản đủ lớn để bán ra khi cần.",
    "Đã tính mức chốt lời, cắt lỗ, giá hòa vốn và lỗ tối đa sau phí.",
    "Số tiền này nếu mất hết tôi vẫn ổn.",
    "Đã ghi lý do mua vào nhật ký."
  ],

  glossary: [
    ["ATO / ATC", "Lệnh khớp ở giá mở cửa / đóng cửa của phiên."],
    ["Bluechip / cổ phiếu trụ", "Cổ phiếu vốn hóa lớn, ảnh hưởng mạnh đến chỉ số."],
    ["BVPS", "Giá trị sổ sách mỗi cổ phiếu = vốn chủ sở hữu ÷ số cổ phiếu."],
    ["CAR", "Hệ số an toàn vốn của ngân hàng = vốn tự có ÷ tài sản có rủi ro."],
    ["CASA", "Tỷ lệ tiền gửi không kỳ hạn trên tổng tiền gửi; cao nghĩa là vốn rẻ."],
    ["Cổ tức tiền mặt / cổ phiếu", "Phần lợi nhuận chia cho cổ đông bằng tiền / bằng cổ phiếu mới."],
    ["Dư mua / dư bán", "Khối lượng lệnh mua / bán đang chờ khớp."],
    ["EPS", "Lợi nhuận trên mỗi cổ phiếu."],
    ["ETF", "Quỹ mô phỏng một chỉ số, giao dịch như cổ phiếu (ví dụ FUEVN100 mô phỏng VN100)."],
    ["GDKHQ", "Ngày giao dịch không hưởng quyền: mua từ ngày này không nhận cổ tức đợt đó, giá tham chiếu được điều chỉnh."],
    ["Giá tham chiếu / trần / sàn", "Giá đóng cửa phiên trước / giá cao nhất / thấp nhất được phép trong phiên."],
    ["Hỗ trợ / kháng cự", "Vùng giá thường bật lên / thường bị đẩy xuống."],
    ["Khối ngoại mua ròng / bán ròng", "Nhà đầu tư nước ngoài mua nhiều hơn / bán nhiều hơn."],
    ["LNST", "Lợi nhuận sau thuế."],
    ["Lô chẵn / lô lẻ", "Bội số của 100 cổ / từ 1 đến 99 cổ."],
    ["MA", "Đường trung bình động, ví dụ MA20 = giá trung bình 20 phiên."],
    ["Margin", "Vay tiền công ty chứng khoán để mua thêm cổ phiếu."],
    ["NIM", "Biên lãi thuần của ngân hàng."],
    ["Nợ xấu", "Khoản vay nhóm 3–5, có nguy cơ mất vốn."],
    ["Nến Nhật", "Cách vẽ giá mở cửa, cao nhất, thấp nhất, đóng cửa của mỗi phiên."],
    ["P/B", "Giá cổ phiếu ÷ giá trị sổ sách mỗi cổ phiếu."],
    ["P/E", "Giá cổ phiếu ÷ EPS; trả bao nhiêu đồng cho 1 đồng lợi nhuận mỗi năm."],
    ["Pha loãng", "EPS giảm do số cổ phiếu tăng (phát hành thêm, thưởng cổ phiếu)."],
    ["ROA", "Lợi nhuận sau thuế ÷ tổng tài sản bình quân."],
    ["ROE", "Lợi nhuận sau thuế ÷ vốn chủ sở hữu bình quân."],
    ["RSI", "Chỉ báo đà giá, thang 0–100; trên 70 tăng nóng, dưới 30 giảm quá đà."],
    ["T+2", "Cổ phiếu và tiền về tài khoản sau 2 ngày làm việc kể từ ngày khớp."],
    ["Thanh khoản", "Mức dễ mua bán của một cổ phiếu, thường đo bằng khối lượng giao dịch."],
    ["Tỷ lệ bao phủ nợ xấu", "Dự phòng đã trích ÷ nợ xấu; trên 100% là có đệm tốt."],
    ["Trượt giá", "Chênh lệch giữa giá định khớp và giá khớp thực tế."],
    ["Upside", "Mức tăng kỳ vọng từ giá hiện tại đến giá mục tiêu."],
    ["Vốn hóa", "Giá cổ phiếu × số cổ phiếu đang lưu hành."]
  ]
};
