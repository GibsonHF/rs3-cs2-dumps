//
function script21747(): void {
    var int0 = -1;
    if (((script15532(0) == 1) && (varplayer_9773 != -1 as dbrow))) {
        int0 = dbrow_getfield(varplayer_9773, 507936, 0);
        if ((int0 != -1)) {
            stack(ENUM_GETOUTPUTCOUNT(int0));
            return;
        };
        stack(0);
        return;
    };
    script21108();
    return;
}