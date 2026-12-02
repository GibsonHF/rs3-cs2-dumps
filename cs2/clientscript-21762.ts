//
function script21762(): void {
    if ((int0 == -1)) {
        stack(0);
        return;
    };
    var int1 = 0;
    var int2 = 0;
    var int3 = -1;
    while ((int1 < 6)) {
        int3 = script13416(int0, (int1 + 1));
        if (((int3 != -1) && (int3 != 19073))) {
            int2 = (int2 + 1);
        };
        int1 = (int1 + 1);
    };
    stack(int2);
    return;
}