//
function script21711(): void {
    var int2 = 0;
    stack(int0);
    stack((varbitclient_22877 - 1));
    script21719();
    if (BRANCH_EQUALS(1)) {
        varbitclient_22877 = (int1 + 1);
        int2 = 1;
    };
    stack(int0);
    stack((varbitclient_60444 - 1));
    script21719();
    if (BRANCH_EQUALS(1)) {
        varbitclient_60444 = (int1 + 1);
        int2 = 1;
    };
    if ((int2 == 0)) {
        if (((varbitclient_22877 == 0) || (varbitclient_22877 == varbitclient_60444))) {
            varbitclient_22877 = (int1 + 1);
        } else if ((varbitclient_60445 == 1)) {
            varbitclient_60444 = (int1 + 1);
        } else {
            varbitclient_22877 = (int1 + 1);
        };
    };
    return;
}