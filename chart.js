import Chart from "chart.js/auto";
// =====================================================
//                   Revenue Overview
// =====================================================

const ctx = document.getElementById("myChart");

new Chart(ctx, {
  // =========================
  // type = loại biểu đồ
  // line = biểu đồ đường
  // =========================
  type: "line",

  // ======================================================
  // data = toàn bộ dữ liệu của chart
  // gồm:
  // - labels: tên hiển thị dưới trục X
  // - datasets: dữ liệu thật của biểu đồ
  //
  // Có thể hiểu:
  // data = "chart sẽ hiển thị cái gì"
  // ======================================================
  data: {
    // labels = các mốc trên trục X
    // mỗi phần tử tương ứng với 1 điểm dữ liệu
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],

    // datasets = mảng chứa các bộ dữ liệu
    // vì chart có thể có nhiều line cùng lúc
    datasets: [
      {
        // label = tên dataset
        // thường hiện trong tooltip hoặc legend
        label: "Revenue",

        // data = dữ liệu thật của chart
        // mỗi số tương ứng với labels bên trên
        data: [3500, 2600, 5000, 4500, 5500, 6000],

        // màu của đường line
        borderColor: "blue",

        // màu nền phía dưới line
        backgroundColor: "rgba(59,130,246,0.2)",

        // fill: true
        // tô màu phần dưới đường line
        fill: true,

        // tension = độ cong của line
        // 0 = thẳng
        // càng lớn càng cong
        tension: 0.4,

        // pointRadius = kích thước chấm mặc định
        // 0 = ẩn toàn bộ chấm
        pointRadius: 0,

        // pointHoverRadius
        // kích thước chấm khi hover vào
        pointHoverRadius: 10,

        // pointHitRadius
        // vùng hover ảo
        // càng lớn càng dễ hover
        pointHitRadius: 10,

        // độ dày đường line
        borderWidth: 2,
      },
    ],
  },

  // ======================================================
  // options = khu vực CẤU HÌNH chart
  //
  // data = chart hiển thị gì
  // options = chart hoạt động như thế nào
  //
  // Có thể hiểu:
  // options = phần điều khiển hành vi + giao diện chart
  //
  // Ví dụ:
  // - responsive
  // - tooltip
  // - hover
  // - animation
  // - legend
  // - scale
  // - interaction
  // ======================================================
  options: {
    // responsive: true
    // chart tự co giãn theo màn hình
    //
    // nếu tắt:
    // chart giữ nguyên kích thước cũ
    responsive: true,

    // maintainAspectRatio: false
    //
    // cho phép chart full theo div cha
    //
    // nếu true:
    // chart luôn giữ tỉ lệ mặc định
    //
    // thường phải false
    // để custom width/height bằng CSS
    maintainAspectRatio: false,

    // ==================================================
    // interaction = cách chuột tương tác với chart
    //
    // mode: "index"
    // hover vào 1 vị trí X
    // -> lấy toàn bộ dữ liệu cùng cột
    //
    // intersect: false
    // không cần hover trúng chính xác chấm
    // chỉ cần gần line là được
    // ==================================================
    interaction: {
      mode: "index",
      intersect: false,
    },

    // ==================================================
    // plugins = cấu hình các chức năng mở rộng
    //
    // ví dụ:
    // - tooltip
    // - legend
    // - title
    // ==================================================
    plugins: {
      // tooltip = hộp thông tin khi hover
      //
      // ví dụ:
      // Jan
      // Revenue: 3500
      tooltip: {
        enabled: true,
        displayColors: false,
        titleColor: "aqua",
      },

      // legend = ô chú thích dataset
      //
      // ở line chart thường hiện:
      // ■ Revenue
      //
      // false = ẩn đi
      legend: {
        display: false,
      },
    },
    scales: {
      // ==================================================
      // CẤU HÌNH TRỤC X (TRỤC HOÀNH - NGANG)
      // ==================================================
      x: {
        // grid: Cấu hình các đường lưới dọc chạy thẳng từ trục X lên nhóm đồ thị
        grid: {
          color: "#cccc", // Màu sắc của các đường lưới dọc (mã màu HEX có kèm alpha)
          lineWidth: 1, // Độ dày của các đường lưới dọc (tính bằng pixel)
          drawTicks: false, // false = Ẩn các khấc nhỏ (vạch nhô ra) nằm giữa trục và nhãn chữ
        },
        // border: Cấu hình đường biên chính của trục X (đường thẳng nằm ngang dưới cùng)
        // Lưu ý: Thuộc tính này áp dụng từ phiên bản Chart.js v4+
        border: {
          dash: [5, 5],// Tạo nét đứt cho ĐƯỜNG TRỤC CHÍNH: [độ dài nét liền, độ dài khoảng trống]
          color:"black", 
        },
      },

      // ==================================================
      // CẤU HÌNH TRỤC Y (TRỤC TUNG - DỌC)
      // ==================================================
      y: {
        // grid: Cấu hình các đường lưới ngang chạy từ trục Y băng qua đồ thị
        grid: {
          color: "#cccc", // Màu sắc của các đường lưới ngang
          lineWidth: 1, // Độ dày của các đường lưới ngang
          drawTicks: false, // false = Ẩn các khấc nhỏ (vạch nhô ra) ngay sát các con số trên trục Y

          // borderDash: Cách viết tạo nét đứt cho ĐƯỜNG LƯỚI NỀN của phiên bản cũ (Chart.js v2)
          // Nếu bạn đang dùng Chart.js v3/v4, thuộc tính này sẽ bị phớt lờ và không hoạt động ở đây.
          borderDash: [5, 5],
        },
        // border: Cấu hình đường biên chính của trục Y (đường thẳng đứng sát rìa trái)
        // Lưu ý: Thuộc tính này áp dụng từ phiên bản Chart.js v4+
        border: {
          dash: [5, 5], // Tạo nét đứt cho ĐƯỜNG TRỤC CHÍNH: 5px liền rồi đến 5px trống
          color:"black",
        },
      },
    },
  }
})