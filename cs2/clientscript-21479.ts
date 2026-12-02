//
function script21479(): void {
    script2731(int0, -1, 0);
    var int1 = -1;
    var int2 = script3981();
    var int3 = -1 as quest;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    int1 = (int1 + 1);
    while ((int1 <= int2)) {
        int3 = enum_getvalue(0, 3, 2252 as cs2enum, int1);
        if ((int3 != -1 as quest)) {
            if ((script18798(int3) == 0)) {
                if ((script2193(int3) == 2)) {
                    int4 = (int4 + 1);
                };
            } else {
                int5 = (int5 + 1);
            };
            int6 = (int6 + 1);
        };
    };
    IF_SETTEXT(`Completed: <col=FFFFFF>${inttostring(int4, 10)}/${inttostring((int6 - int5), 10)}</col>`, int0);
    return;
}