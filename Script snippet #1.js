(function() {
    const originalFetch = window.fetch;

    // 🔥 Chỉ lưu các API có chứa từ khóa này trong URL
    const FILTER_KEYWORDS = [
        "item_list",        // bạn giữ lại
        "post/item_list"    // có thể thêm / bớt tùy ý
    ];

    // nơi lưu tất cả response
    let collected = [];

    window.fetch = async function() {
        const url = arguments[0];

        const response = await originalFetch.apply(this, arguments);
        const clone = response.clone();

        // check if URL matches any keyword
        const matched = FILTER_KEYWORDS.some(key => url.includes(key));

        if (matched) {
            clone.text().then(text => {
                console.log("💾 Saved:", url);

                collected.push({
                    url: url,
                    timestamp: Date.now(),
                    body: text
                });
            });
        }

        return response;
    };

    // 💾 Hàm download 1 file JSON duy nhất
    window.exportCollectedResponses = function() {
        const blob = new Blob(
            [JSON.stringify(collected, null, 2)],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.href = url;
        a.download = "responses.json";
        a.click();

        URL.revokeObjectURL(url);

        console.log("📥 Đã tải file responses.json (", collected.length, " responses )");
    };

    console.log("%cSnipet capture response đã chạy!", "color: green; font-size: 14px");
    console.log("Khi muốn tải file, chạy: %cexportCollectedResponses()", "color: yellow");

})();
