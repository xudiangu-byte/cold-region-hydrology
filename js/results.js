(() => {
    "use strict";

    // 正式成果按时间倒序填写。id 用作链接，发布后请保持稳定。
    // { id, title, journal, year, summary, authors, image, background, methods, findings, url }
    const publications = [];

    // 论文选定前展示研究专题，不把专题当作已发表的论文。
    const topics = [
        {
            id: "snow", title: "积雪与融雪径流", summary: "同样厚度的积雪，融化后会产生多少水？",
            background: "雪层中既有冰晶，也有空气。估算一片积雪能融出多少水，需要同时知道雪层厚度和密度。把融水折算成水层厚度，就得到了雪水当量。",
            methods: "在不同海拔和坡向测量雪深，从雪坑中分层取样、称重。把观测结果与卫星记录的积雪覆盖范围、河道流量对照，可以追踪融雪如何补给河流。",
            image: "images/snow.jpg", caption: "斯佩里冰川雪坑取样", credit: "USGS", source: "a-hand-dug-snow-pit-sperry-glacier"
        },
        {
            id: "glacier", title: "冰川融水与河流补给", summary: "冰川消融的季节变化，如何反映在下游河流的流量上？",
            background: "冰川下游河流的水可能来自降雨、季节性积雪和冰川冰。不同水源的补给时段不同，仅凭河流水位很难区分它们的贡献。",
            methods: "将冰川表面的消融观测与气温、降水及下游流量记录按时间对齐，结合遥感影像上的雪线变化，分析不同季节的径流来源。",
            image: "images/runoff.jpg", portrait: true, caption: "阿拉斯加德纳里国家公园的冰川与融水河道", credit: "Dennis G. Dye / USGS", source: "retreating-glacier-and-runoff-glacial-melt"
        },
        {
            id: "permafrost", title: "冻土与地表水", summary: "冻土融化时，地表积水和排水路径会发生哪些变化？",
            background: "富含地下冰的冻土融化后，地面可能下沉形成洼地。水在洼地聚集，形成热融湖塘。洼地与周边河道的连通程度会影响积水能保留多久。",
            methods: "比较不同时期的湖岸线和地表高程，结合地温、土壤含水量及活动层厚度观测，追踪湖塘扩张、萎缩与排水路径的变化。",
            image: "images/lakes.jpg", caption: "北极地区的热融湖群", credit: "Miriam Jones / USGS", source: "thermokarst-lakes"
        },
        {
            id: "avalanche", title: "雪崩运动与影响范围", summary: "怎样从雪崩堆积物辨认积雪的运动路径和最远到达位置？",
            background: "雪崩从坡面释放后，可能沿沟谷运动，最终在坡脚或道路附近堆积。记录堆积范围有助于辨认曾经受到影响的区域。",
            methods: "对照事件前后的遥感影像，在地形图上标记起始区、运动通道和堆积区。把多次事件的边界与道路位置叠加，可以识别需要重点调查的路段。",
            image: "images/avalanche.jpg", caption: "美国冰川国家公园公路旁的雪崩堆积物", credit: "USGS", source: "avalanche-debris-roadside"
        },
        {
            id: "outburst", title: "冰湖溃决与下游洪水", summary: "冰湖快速排水后，洪峰需要多久才能到达下游？",
            background: "冰川阻挡水流时，上游可能形成冰坝湖。湖水经冰下通道快速排出，会引起下游河流水位上涨。湖面下降与下游洪峰往往并不同步。",
            methods: "把湖泊水位、冰川前缘影像与沿河水文站的记录放在同一时间轴上，比较各站开始涨水及出现洪峰的时间，再分析河谷地形对洪水传播的影响。",
            image: "images/flood.jpg", caption: "门登霍尔冰川下方涌出的冰湖溃决洪水", credit: "Aaron Jacobs / NWS", source: "suicide-basin-glacial-lake-outburst-flood-juneau-alaska"
        },
        {
            id: "weather", title: "高山气象与雪灾监测", summary: "气温、风速和风向记录如何帮助理解山坡上的积雪变化？",
            background: "山区的风会把积雪从迎风坡搬运到背风坡。即使两处接收到相近的降雪量，雪层厚度和结构也可能不同。",
            methods: "结合山脊气象站记录与不同坡向的雪深、雪层剖面观测，分析降雪前后风场变化和局地积雪的关系，再与历史雪崩记录对照。",
            image: "images/weather.jpg", caption: "斯诺斯利普山气象站架设现场", credit: "Erich Peitzsch / USGS", source: "snowslip-mountain-weather-station-mt"
        }
    ];
    const showingTopics = publications.length === 0;
    const items = showingTopics ? topics : publications;
    const photoSource = item => "https://www.usgs.gov/media/images/" + item.source;
    const label = item => item.source ? "研究专题" : [item.journal, item.year].filter(Boolean).join(" · ");
    const credits = document.querySelector("[data-credits]");
    if (credits && showingTopics) {
        for (const topic of topics) {
            const a = document.createElement("a");
            a.href = photoSource(topic);
            a.textContent = topic.caption;
            credits.append(a);
        }
    }
    const archive = document.getElementById("archive");
    const selectedId = new URLSearchParams(location.search).get("id");
    const current = archive && [...publications, ...topics].find(item => item.id === selectedId);

    function setCover(cover, item) {
        if (item.image) {
            const image = document.createElement("img");
            image.alt = item.caption || "";
            if (item.portrait) {
                image.className = "portrait";
                image.style.objectPosition = "center 26%";
            }
            image.loading = "lazy";
            image.src = item.image;
            cover.append(image);
        } else {
            cover.hidden = true;
        }
    }

    function makeCard(item) {
        const card = document.createElement("a");
        card.className = "result-card";
        card.href = "results.html?id=" + encodeURIComponent(item.id);
        card.innerHTML = `
            <div class="cover" aria-hidden="true"></div>
            <div class="card-copy">
                <p class="journal"></p>
                <h3></h3>
                <p class="summary"></p>
                <span class="more">查看详情 <span aria-hidden="true">→</span></span>
            </div>`;
        setCover(card.querySelector(".cover"), item);
        card.querySelector(".journal").textContent = label(item);
        card.querySelector("h3").textContent = item.title;
        card.querySelector(".summary").textContent = item.summary;
        return card;
    }

    if (showingTopics && archive) document.querySelector("#paper .more").textContent = "全部专题 →";
    if (current) {
        const paper = document.getElementById("paper");
        archive.hidden = true;
        paper.hidden = false;
        document.title = current.title + " | 寒区水文与灾害研究团队";
        paper.querySelector("h1").textContent = current.title;
        paper.querySelector(".journal").textContent = label(current);
        paper.querySelector(".byline").textContent = current.authors || "";
        paper.querySelector(".byline").hidden = !current.authors;
        if (current.source) {
            const caption = paper.querySelector(".photo-caption");
            const credit = document.createElement("a");
            credit.href = photoSource(current);
            credit.textContent = current.credit;
            caption.append(current.caption + " · ", credit);
            caption.hidden = false;
            paper.querySelector('[data-field="background"]').previousElementSibling.textContent = "研究问题";
            paper.querySelector('[data-field="methods"]').previousElementSibling.textContent = "观测与分析";
        }
        setCover(paper.querySelector(".cover"), current);
        for (const field of paper.querySelectorAll("[data-field]")) {
            field.textContent = current[field.dataset.field] || "";
            field.hidden = field.previousElementSibling.hidden = !field.textContent;
        }
        const link = paper.querySelector(".source");
        if (current.url) {
            link.href = current.url;
            link.hidden = false;
        } else {
            paper.querySelector(".source-row").hidden = true;
        }
    } else if (items.length) {
        const grid = document.querySelector("[data-results]");
        if (archive && showingTopics) archive.querySelector("h1").textContent = "研究专题";
        if (!archive && showingTopics) document.querySelector(".results-heading a").textContent = "全部专题 →";
        grid.hidden = false;
        const visible = archive ? items : items.slice(0, showingTopics ? 3 : 6);
        grid.append(...visible.map(makeCard));
    }
})();
