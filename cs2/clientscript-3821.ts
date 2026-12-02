//
function script3821(int0: number): void {
    script3811();
    var int1 = [];
    var int2 = 0;
    var int3 = DB_GETFIELDCOUNT(int1, 1601568);
    while ((int2 < int3)) {
        if ((dbrow_getfield(int1, 1601568, int2) == int0)) {
            stack(int1);
            stack(int0);
            script3820(int2);
            stack(script6428(1));
            return;
        };
        int2 = (int2 + 1);
    };
    stack(0);
    return;
}