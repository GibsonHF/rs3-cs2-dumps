//
function script21200(): void {
    var int1 = 104136722;
    unk11442();
    var int2 = [];
    var int3 = 0;
    var int4 = -1;
    var int5 = -1;
    var int6 = (0 - 4);
    var int7 = (2500 * 10);
    if ((int2 <= 1)) {
        IF_SETTEXT("Dependencies", comp(1589, 17));  // plugin_hub_parent_install:dependency_title
        script2995(104136722, int3, 0, 0, 0, 0, 0, 40, 1, 0, 13569, "The selected plugin has no dependencies.");
    } else {
        IF_SETTEXT("Installing includes all dependencies:", comp(1589, 17));  // plugin_hub_parent_install:dependency_title
        while ((int3 < int2)) {
            stack(int3);
            unk11996();
            [int4, int5] = [];
            if ((int4 != int0)) {
                int6 = (int6 + 4);
                script14391(int1, int3, 0, int6, 0, 0, 0, 72, 1, 0);
                stack(int1);
                stack(int3);
                stack(int4);
                stack(1);
                script21190();
                stack(int1);
                stack((int7 + int3));
                script21130();
                if ((CC_FINDBYCATEGORY() == 1)) {
                    CC_DELETE();
                };
                int6 = (int6 + 72);
            };
            int3 = (int3 + 1);
        };
    };
    script19620(104136723, 104136722, int6, -1, -1, 0, 0, 24);
    return;
}