// ==UserScript==
// @name         HH3D Vấn đáp (Dữ liệu cứng 120 câu)
// @namespace    http://tampermonkey.net/
// @version      2.1
// @description  Tự động giải Vấn Đáp Tổng Môn trên Hoathinh3d với dữ liệu câu hỏi cứng 120 câu
// @author       Vuonggia
// @match        https://hoathinh3d.lol/van-dap-tong-mon*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // --- Dữ liệu câu hỏi cứng 120 câu ---
    const LOCAL_QUESTION_DATA = {
        "Thần Thông Bí Cảnh xuất hiện trong bộ phim hoạt hình nào dưới đây ?": "Vĩnh Sinh",
        "Lâm Động trong Vũ Động Càn Khôn sử dụng vũ khí loại nào sau đây ?": "	Thương",
        "Tần Mục là nhân vật chính trong bộ phim hoạt hình trung quốc nào sau đây ?": "	Mục Thần Ký",
        "Cơ Tử Nguyệt là nhân vật trong các bộ hoạt hình trung quốc nào sau đây ?": "Già thiên",
        "Trong Vĩnh Sinh - Phương Hàn hẹn ước 10 năm cùng với ai ?": "Hoa thiên đô ",
        "Trước khi đến Linh Khê Tông, Bạch Tiểu Thuần trong Nhất Niệm Vĩnh Hằng ở đâu ?": "	Mạo Nhi Sơn Thôn",
        "Mẹ của Mạnh Xuyên trong Thương Nguyên Đồ tên là gì ?": "Bạch Niệm Vân",
        "Vũ khí mà Tiêu Viêm trong Đấu Phá Thương Khung luôn mang bên mình có tên gọi là gì": "Huyền Trọng Xích",
        "Nhân vật nào luôn bất bại trong phim Hoạt Hình Trung Quốc, được ví như One-Punch Man ?": "Từ Dương",
        "Diệp Phàm là nhân vật chính trong bộ hoạt hình trung quốc nào ?": "Già Thiên",
        "Nhân vật chính trong Đấu Chiến Thiên Hạ là ai?": "	Đại Phong",
        "Trương Tiểu Phàm trong phim Tru Tiên còn có tên gọi là ?": "	Quỷ Lệ",
        "Lâm Phong là nhân vật trong bộ hoạt hình trung quốc nào sau đây ?": "Vạn Giới Độc Tôn	",
        "Ai là mẹ của Đường Tam?": "A Ngân",
        "Tình đầu của Diệp Phàm trong Già Thiên là ai ?": "Lý Tiểu Mạn",
        "Nghịch Thiên Nhi Hành là một nhân vật trong bộ phim hh3d nào sau đây ?": "Vũ Canh Kỷ",
        "Nhân vật chính trong Man Hoang Tiên Giới là ai?": " ?	Lục Hàng Chi",
        "Tần Vũ trong Tinh Thần Biến được tặng pháp bảo siêu cấp vip pro nào để tu luyện nhanh chóng ?": "Khương Lan Tháp",
        "Nghịch Hà Tông là Tông Môn trong bộ hoạt hình trung quốc nào sau đây ?": "Nhất Niệm Vĩnh Hằng",
        "Trong Đấu La Đại Lục, Đường Hạo là gì của Đường Tam?": " Cha",
        "Thánh nữ nào trong Già Thiên bị nhân vật chính Diệp Phàm lấy mất cái áo lót ?": "Diêu Hi",
        "Công pháp gì giúp Tiêu Viêm trong Đấu Phá Thương Khung hấp thụ nhiều loại dị hỏa ": "Phần Quyết",
        "Man Hồ Tử trong phim "Phàm Nhân Tu Tiên" tu luyện công pháp nào?": "Thác Thiên Ma Công",
        "Lý Trường Thọ trong Sư Huynh A Sư Huynh xuyên không về Hồng Hoang bái sư ở đâu ?": "Độ Tiên Môn",
        "Trong bộ Tiên Nghịch, nhân vật chính Vương Lâm khi ở quê nhà còn có tên khác là gì ?": "Thiết Trụ",
        "Nhân vật Bách Lý Đồ Minh xuất hiện trong phim hoạt hình nào dưới đây ?": "Trảm Thần Chi Phàm Trần Thần Vực",
        "Ngụy Anh (Ngụy Vô Tiện) là nhân vật trong bộ hhtq nào sau đây ?": "Ma Đạo Tổ Sư",
        "Vũ hồn của Đới Mộc Bạch là gì?": "Bạch Hổ",
        "Tần Nam là nhân vật chính trong bộ hoạt hình trung quốc nào sau đây ?": "Tuyệt Thế Chiến Hồn",
        "Lý Tinh Vân là một nhân vật trong bộ phim hoạt hình trung quốc nào sau đây ?": "Họa Giang Hồ Chi Bất Lương Nhân",
        "Hàn Lập trong Phàm Nhân Tu Tiên gia nhập môn phái nào đầu tiên ?": "Thất Huyền Môn",
        "Nhân vật chính của "Thần Ấn Vương Tọa" là ai?": "Long Hạo Thần",
        "Nhân vật chính Lý Trường Thọ trong Sư Huynh A Sư Huynh đã tỏ tình với ai ?": "Vân Tiêu",
        "Bạch Tiểu Thuần trong Nhất Niệm Vĩnh Hằng luôn được ai âm thầm giúp đỡ ?": "Đỗ Lăng Phỉ",
        "Độc Cô Bác trong Đấu La Đại Lục có vũ hồn gì ?": "Bích Lân Xà",
        "Nhân vật chính trong Yêu Thần Ký tên là gì ?": "Nhiếp Ly",
        "Trong Già Thiên, thể chất Diệp Phàm là thể chất gì ?": "Hoang Cổ Thánh Thể",
        "Tiêu Viêm trong Đấu Phá Thương Khung đã Hẹn Ước 3 Năm với ai ?": "Nạp Lan Yên Nhiên",
        "Y Lai Khắc Tư là một nhân vật trong bộ phim hoạt hình trung quốc nào sau đây ?": "Cả 1 và 2 (ĐLĐL2, TÂVT)",
        "Đâu là nhân vật chính trong phim Bách Luyện Thành Thần ?": "La Chinh",
        "Bách Lý Đông Quân là nhân vật trong bộ hoạt hình trung quốc nào sau đây ?": "Thiếu Niên Bạch Mã Tuý Xuân Phong",
        "Trong Tiên Nghịch, Vương Lâm nhận được truyền thừa gì ở Cổ Thần Chi Địa ?": "Ký Ức",
        "Lâm Động trong Vũ Động Càn Khôn học được Linh Võ Học nào khi vào bia cổ Đại Hoang ?": "Đại Hoang Tù Thiên Chỉ",
        "Sư phụ của Lý Trường Thọ là ai ?": "Tề Nguyên",
        "Mẫu thân của La Phong trong Thôn Phệ Tinh Không tên là gì ?": "Cung Tâm Lan",
        "Cháu dượng của Bạch Tiểu Thuần trong Nhất Niệm Vĩnh Hằng là ai ?": "Tống Khuyết",
        "Mẹ của Tần Trần là ai ?": "Tần Nguyệt Trì",
        "Nhân vật chính trong Ta Có Thể Giác Ngộ Vô Hạn là ai?": "Tiêu Vân",
        "Long Tuyền Kiếm xuất hiện trong bộ phim hoạt hình nào dưới đây ?": "Họa Giang Hồ Chi Bất Lương Nhân",
        "Trong phim Tiên Nghịch, Vương Lâm vô tình có được pháp bảo nghịch thiên nào ?": "Thiên Nghịch Châu",
        "Mối tình đầu của Diệp Thần trong Tiên Võ Đế Tôn là ai ?": "Cơ Ngưng Sương",
        "Ninh Diêu là một nhân vật trong bộ phim hoạt hình trung quốc nào sau đây ?": "Kiếm Lai",
        "Thiên Hoả Tôn Giả trong Đấu Phá Thương Khung dùng thi thể của ai để hồi sinh ?": "Vân Sơn",
        "Mục đích tu luyện của Vương Lâm trong Tiên Nghịch theo diễn biến phim hiện tại là gì?": "Báo Thù",
        "Trong Tru Tiên, Điền Bất Dịch là thủ tọa của Phong nào?": "Đại Trúc Phong",
        "Trương Tiểu Phàm trong Tru Tiên từng được nhận vào môn phái nào?": "Thanh Vân Môn",
        "Nhân vật chính trong Thương Nguyên đồ là ai ?": "Mạnh Xuyên",
        "Phương Hàn trong Vĩnh Sinh xuất thân là gì ở nhà họ Phương ?": "Nô Bộc",
        "Tại sao Hàn Lập khi gặp Phong Hi không chạy mà ở lại giúp đỡ chế tạo Phong Lôi Sí ?": "Vì đánh không lại",
        "Lâm Thất Dạ trong Trảm Thần sở hữu sức mạnh của vị thần nào ?": "Thiên Sứ",
        "Khi ở Già Nam Học Viện, Tiêu Viêm thu phục được loại dị hỏa nào ?": "Vẫn Lạc Tâm Viêm",
        "Dạ Táng còn là biệt danh của ai trong Nhất Niệm Vĩnh Hằng ?": "Bạch Tiểu Thuần",
        "Vũ hồn của Tiểu Vũ là gì?": "Nhu Cốt Thỏ",
        "Phụ Thân của Lâm Động trong Vũ Động Càn Khôn là ai ?": "Lâm Khiếu",
        "Tiêu Thần là nhân vật chính trong bộ hoạt hình Trung Quốc nào sau đây ?": "Trường Sinh Giới",
        "Vũ Canh là nhân vật trong bộ hoạt hình trung quốc nào sau đây ?": "Vũ Canh Kỷ",
        "Vũ khí của Đàm Vân trong Nghịch Thiên Chí Tôn là gì ?": "Hồng Mông Thần Kiếm",
        "Mẹ của Thạch Hạo trong Thế Giới Hoàn Mỹ tên là gì": "Tần Di Ninh",
        "Huân Nhi là công chúa của bộ tộc nào?": "	Cổ Tộc",
        "Hoắc Vũ Hạo là hậu nhân của ai trong Sử Lai Khắc ?": "Đái Mộc Bạch",
        "Bạch Nguyệt Khôi là tên nhân vật chính trong bộ phim hoạt hình trung quốc nào sau đây ?": "Linh Lung",
        "Đạo lữ của Hàn Lập là ai ?": "	Nam Cung Uyển",
        "Hàn Lập trong Phàm Nhân Tu Tiên từng cứu ai mà bị hấp thụ tu vi giảm xuống Luyện Khí Kỳ ?": "Nam Cung Uyển",
        "Em trai ruột của Thạch Hạo trong Thế Giới Hoàn Mỹ là ai ?4": "Tần Hạo",
        "Nam chính trong bộ hoạt hình trung quốc Ám Hà Truyện là ai ?": "Tô Mộ Vũ",
        "Lục Tuyết Kỳ trong Tru Tiên thuộc Phong nào trong Thanh Vân Môn?": "Tiểu Trúc Phong",
        "Hàn Lập trong Phàm Nhân Tu Tiên đến Thất Huyền Môn bái ai làm thầy ?": "Mặc Đại Phu",
        "Bạch Tiểu Thuần là nhân vật chính trong bộ hoạt hình trung quốc nào ?": "Nhất Niệm Vĩnh Hằng",
        "Bộ phim nào sau đây thuộc tiểu thuyết của tác giả Thiên Tằm Thổ Đậu": "Tất cả đáp án trên (ĐCT, VĐCK, ĐPTK)",
        "Nam chính trong bộ Quyến Tư Lượng là ai ?": "	Kính Huyền",
        "Tiêu Khinh Tuyết xuất hiện trong bộ hoạt hình nào dưới đây ?": "Tuyệt Thế Chiến Hồn",
        "Lý Tinh Vân trong Họa Giang Hồ Chi Bất Lương Nhân sử dụng vũ khí nào sau đây ?": "Long Tuyền Kiếm",
        "Người bạn thuở nhỏ của Trương Tiểu Phàm trong Tru Tiên là ai ?": "Lâm Kinh Vũ",
        "Số hiệu vị thần của main trong Trảm Thần: Phàm Trần Thần Vực là số mấy ?": "003",
        "Lâm Thất Dạ là nhân vật trong bộ phim hoạt hình trung quốc nào sau đây ?": "Trảm Thần",
        "Sư phụ của Bạch Tiểu Thuần trong Nhất Niệm Vĩnh Hằng là ai ?": "Lý Thanh Hậu",
        "Nhân vật nào sau đây được mệnh danh là Vua Lỳ Đòn trong Đấu Phá Thương Khung ?": "Phượng Thanh Nhi",
        "Ai là huynh đệ và cũng là người thầy mà Vương Lâm trong Tiên Nghịch kính trọng nhất ?": "Tư Đồ Nam",
        "Nhân vật chính của Đấu La Đại Lục là ai?": "	Đường Tam",
        "Thần vị mà Đường Tam đạt được là gì?": "Hải Thần và Tu La Thần",
        "Diễm Linh Cơ là nhân vật trong phim hoạt hình trung quốc nào ?": "Thiên Hành Cửu Ca",
        "Tử Nghiên trong Đấu Phá Thương Khung thuộc chủng tộc nào ?": "Thái Hư Cổ Long",
        "Kính Huyền trong Quyến Tư Lượng là hậu duệ của tộc nào ?": "Thần Tộc",
        "Khô Lâu Đà Chủ xuất hiện trong bộ phim hoạt hình nào dưới đây ?": "Võ Thần Chúa Tể",
        "Chủ nhân đời trước của Vẫn Lạc Tâm Viêm trong Đấu Phá Thương Khung là ai ?": "Diệu Thiên Hỏa",
        "Trần Bình An là nam chính trong bộ phim hoạt hình trung quốc nào ?": "Kiếm Lai",
        "Ai là người thầy của Đường Tam?": "Đại Sư
        "Thú cưng Thôn Thôn trong Nguyên Tôn sinh ra có sức mạnh ngang cảnh giới nào ?": "Thái Sơ Cảnh",
        "Diệp Thần trong Tiên Võ Đế Tôn gia nhập Tông Môn nào đầu tiên ?": "Chính Dương Tông",
        "Mục đích chính tu luyện của Tần Vũ trong Tinh Thần Biến là gì ??": "Vì muốn được cưới Khương Lập",
        "Tỉnh Cửu là nhân vật chính trong bộ phim hoạt hình trung quốc nào sau đây ?": "Đại Đạo Triều Thiên",
        "Nhị ca của Tiêu Viêm trong Đấu Phá Thương Khung tên gì ?": "Tiêu Lệ",
        "Nhiếp Phong là nhân vật chính trong phim hoạt hình trung quốc nào ?": "Chân Võ Đỉnh Phong",
        "Đại ca của Tiêu Viêm trong Đấu Phá Thương Khung tên gì ?": "Tiêu Đỉnh",
        "Vũ hồn của Chu Trúc Thanh là gì?": "U Minh Linh Miêu",
        "Nhân vật chính trong Quân Tử Vô Tật là ai?": "	Dao Cơ",
        "Ám tinh giới được xuất hiện trong bộ phim hoạt hình nào dưới đây ?": "Tinh Thần Biến",
        "Đàm Vân là nhân vật chính trong bộ phim hoạt hình trung quốc nào sau đây ?": "Nghịch Thiên Chí Tôn",
        "Đâu là tuyệt kỹ số 1 Hạo Thiên Tông mà Đường Hạo dạy cho con trai trong Đấu La Đại Lục ?": "Đại Tu Di Chùy",
        "Sư phụ mà Diệp Thần yêu trong Tiên Võ Đế Tôn là ai ?": "Sở Huyên Nhi",
        "Vũ hồn thứ hai của Đường Tam là gì?": "Hạo Thiên Chùy",
        "Triệu Ngọc Chân là nhân vật trong bộ hoạt hình trung quốc nào sau đây ?": "Thiếu Niên Bạch Mã Túy Xuân Phong",
        "Tiêu Viêm đã lập nên thế lực nào khi ở Học Viện Già Nam ?": "Bàn Môn",
        "Hoang Thiên Đế là nhân vật chính trong bộ phim hoạt hình trung quốc nổi tiếng nào ?": "Thế Giới Hoàn Mỹ",
        "Nữ chính cũng là vợ Đông Bá Tuyết Ưng trong Tuyết Ưng Lĩnh Chủ là ai sau đây ?": "Dư Tĩnh Thu",
        "Ông nội của Lâm Động trong Vũ Động Càn Khôn là ai ?": "Lâm Chấn Thiên",
        "Vũ hồn của Mã Hồng Tuấn là gì?": "Hỏa Phượng Hoàng",
        "Hàn Lập sở hữu những vật phẩm nào dưới đây ?": "Thanh Trúc Phong Vân Kiếm",
        "Lạc Ly trong Đại Chúa Tể là nhân vật trong Tộc nào ?": "Lạc Thần Tộc"
        "Trong Phàm Nhân Tu Tiên ai bị luyện thành khôi lỗi Khúc Hồn ?": "	Trương Thiết".
        "Mục Trần trong Đại Chúa Tể liên kết Huyết Mạch với ?:"	"Cửu U Tước",
        "Nữ chính trong bộ Quyến Tư Lượng là ai ?:"	"Đồ Lệ",
        "Sư Phụ thứ 2 của Lý Trường Thọ trong phim là ai ?:"	"Thái Thanh Thánh Nhân",
        "Vân Triệt là tên nhân vật chính trong bộ phim hoạt hình trung quốc nào sau đây ?:"	"Nghịch Thiên Tà Thần",
        "Sư mẫu của Bạch Tiểu Thuần trong Nhất Niệm Vĩnh Hằng là ai ?:"	"Hứa Mị Nương",
        "Ai là người đứng đầu Vũ Hồn Điện?:"	"Bỉ Bỉ Đông
        "Phương Hàn là nhân vật trong bộ hoạt hình trung quốc nào sau đây ?:"	"Vĩnh Sinh",
        "Thế lực nào là đối thủ lớn nhất của Tiêu Viêm trong Đấu Phá Thương Khung?:"	 "Hồn Điện",
        "Đấu Sát Toàn Viên Kiếm là một kỹ năng trong bộ phim hoạt hình trung quốc nào ?:"	"Thần Ấn Vương Toạ",
        "Trong bộ Đấu Phá Thương Khung, Tiêu Viêm tìm đến ai để cứu Dược Lão ?:"	"Phong Tôn Giả",
        "Vương Lâm trong phim Tiên Nghịch dựa vào gì để vô địch cùng cảnh giới ?:"	"Cực Cảnh",
        "Công pháp nào sau đây là của Hàn Lập trong Phàm Nhân Tu Tiên ?:"	"Đại Diễn Quyết",
        "Sử Lai Khắc Thất Quái đã từng đến nơi nào để luyện tập?:"	 "Hải Thần Đảo",
        "Đâu là Thái Cổ Thập Hung trong phim Thế Giới Hoàn Mỹ ?:"	"Tất cả đáp án trên (ĐTT, CU, CL)",
        "Tần Vũ trong Tinh Thần Biến khiếm khuyết đan điền nhờ đâu mới có thể tu luyện ?:"	"Lưu Tinh Lệ
        "Trong 2 Admin của website HoatHinh3D là ai ?:" (Biệt danh chính xác ở web)	"Từ Dương".
        "Dược Trần trong Đấu Phá Thương Khung đã từng bị đồ đệ nào phản bội ?:"	"Hàn Phong".
        "Tại sao Đường Tam bị Đường Môn truy sát ở tập đầu phim Đấu La Đại Lục ?:"	"Học trộm tuyệt học bổn môn",
        "Phượng Thanh Nhi trong Đấu Phá Thương Khung thuộc chủng tộc nào ?:"	"Thiên Yêu Hoàng Tộc",
        "Tiêu Viêm trong Đấu Phá Thương Khung sử dụng loại vũ khí nào sau đây ?:"	"Thước",
        "Tiêu Thần là nhân vật chính trong bộ phim hoạt hình trung quốc nào sau đây ?:"	"Trường Sinh Giới",
        "Danh xưng Tàn Thi Bại Thuế là của nhân vật nào trong Hoạ Giang Hồ Chi Bất Lương Nhân ?:"	"Hàng Thần",
        "Lâm Thất Dạ là nhân vật trong bộ hoạt hình trung quốc nào sau đây ?:"	"Trảm Thần",
        "Hồn hoàn màu nào mạnh nhất?:"	"Đỏ",
        "Lâm Động trong Vũ Động Càn Khôn luyện hóa Tổ Phù nào đầu tiên ?:"	"Thôn Phệ Tổ Phù",
        "Ai là nhân vật chính trong bộ phim hoạt hình trung quốc Thần Mộ ?:"	"Thần Nam",
        "Các cấp bậc nào sau đây thuộc phim Đấu Phá Thương Khung ?:"	"Đấu Tông",
        "Tiêu Viêm trong Đấu Phá Thương Khung thuộc gia tộc nào?:"	"Tiêu Gia",
        "Mục Vân là nhân vật trong bộ hoạt hình trung quốc nào sau đây ?:"	"Vô Thượng Thần Đế",
        "Phương Hàn trong Vĩnh Sinh nhận được Giao Phục Hoàng Tuyền Đồ từ ai ?":	Bạch Hải Thiện",
    };
    let questionDataCache = { questions: LOCAL_QUESTION_DATA };

    // --- Biến trạng thái ---
    let quizStarted = false;
    let questionsAnsweredCount = 0;
    let mainIntervalId = null;
    let questionProcessingIntervalId = null;
    let lastQuestionText = '';
    let isWaitingForNextQuestion = false;
    let currentWaitAttempts = 0;

    const CHECK_INTERVAL_MAIN = 500;
    const DELAY_AFTER_START_CLICK = 1500;
    const WAIT_FOR_NEXT_QUESTION_INTERVAL = 1000;
    const MAX_WAIT_FOR_NEXT_QUESTION_ATTEMPTS = 10;
    const DELAY_AFTER_ANSWER_CLICK_SUCCESS = 750;
    const DELAY_AFTER_ANSWER_CLICK_FAIL = 2000;

    // --- Hàm log ---
    function log(msg, level = 'info') {
        const prefix = `[HH3D][${new Date().toLocaleTimeString()}]`;
        switch(level) {
            case 'warn': console.warn(prefix, msg); break;
            case 'error': console.error(prefix, msg); break;
            default: console.log(prefix, msg);
        }
    }

    // --- Overlay hiển thị ---
    function updateAnswerOverlay(questionText, answerText, statusText, methodText) {
        let overlay = document.getElementById('hh3d-answer-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'hh3d-answer-overlay';
            Object.assign(overlay.style, {
                position: 'fixed',
                top: '110px',
                left: '10px',
                backgroundColor: 'rgba(0,0,0,0.7)',
                color: 'white',
                padding: '15px',
                borderRadius: '8px',
                zIndex: '99999',
                fontFamily: 'Arial, sans-serif',
                fontSize: '14px',
                maxWidth: '300px'
            });
            document.body.appendChild(overlay);
        }

        const correctCircles = document.querySelectorAll('#progress .progress-circle.correct');
        const answeredCount = correctCircles ? correctCircles.length : 0;

        overlay.innerHTML = `
            <p><strong>Trạng thái:</strong> <span style="color: yellow;">${statusText}</span></p>
            <p><strong>Câu hỏi:</strong> <span style="color: lightblue;">${questionText}</span></p>
            <p><strong>Đáp án:</strong> <span style="color: lightgreen;">${answerText}</span></p>
            <p><strong>Độ chính xác:</strong> <em>${methodText}</em></p>
            <p><strong>Đã trả lời:</strong> ${answeredCount}/5</p>
        `;
    }

    // --- Xử lý Quiz ---
    function processQuizOrQuestionStep() {
        const startButton = document.getElementById('start-quiz-button');
        if (startButton && window.getComputedStyle(startButton).display !== 'none') {
            if (!quizStarted) {
                startButton.click();
                quizStarted = true;
                lastQuestionText = '';
                setTimeout(startQuestionProcessing, DELAY_AFTER_START_CLICK);
            }
        }
    }

    function startQuestionProcessing() {
        if (questionProcessingIntervalId) clearInterval(questionProcessingIntervalId);
        isWaitingForNextQuestion = false;
        currentWaitAttempts = 0;
        questionProcessingIntervalId = setInterval(processQuestionAnswerLogic, CHECK_INTERVAL_MAIN);
    }

    function processQuestionAnswerLogic() {
        if (isWaitingForNextQuestion) return;

        const correctCircles = document.querySelectorAll('#progress .progress-circle.correct');
        questionsAnsweredCount = correctCircles ? correctCircles.length : 0;

        if (questionsAnsweredCount >= 5) {
            updateAnswerOverlay('Hoàn thành!', 'Thành công!', 'Đã xong 5/5 câu', '');
            clearInterval(questionProcessingIntervalId);
            questionProcessingIntervalId = null;
            return;
        }

        const questionElement = document.getElementById('question');
        const currentQuestionText =
