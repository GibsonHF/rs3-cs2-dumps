//
function script21316(): void {
    stack(int0);
    stack(int1);
    stack(int2);
    script21317();
    var int3 = [];
    if ((int3 <= 0)) {
        script20480(int0, 131, 0, 0, 1, 1, 240, 18, 0, 0, 2100, "No paths available.<br><br>Update any search terms or update your filter selection.", 16777215, 1, 1);
        CC_SETTEXTALIGN(1, 1, 16);
        stack(0);
        return;
    };
    if ((int3 < IF_GETHEIGHT(IF_GETPARENTLAYER(int0)))) {
        stack(0);
        return;
    };
    stack(int3);
    return;
}