//
function script21555(): void {
    var int0 = 1;
    var int1 = 1;
    var int2 = 0;
    while ((int0 <= 18)) {
        int1 = 1;
        while ((int1 <= 14)) {
            int2 = ((3200 + ((int0 - 1) * 14)) + int1);
            if ((CC_FIND(comp(365, 20), int2) == 1)) {  // settings:set_value
                stack(int0);
                stack(int1);
                script21552();
            };
            int1 = (int1 + 1);
        };
        int0 = (int0 + 1);
    };
    return;
}