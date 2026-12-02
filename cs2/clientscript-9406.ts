//
function script9406(int0: number, int1: number): string {
    stack(int1);
    script3827();
    var int2 = [];
    var string0 = "Adventure Guide Path";
    stack(int1);
    script21286();
    var int3 = [];
    stack(int1);
    script21287();
    var int4 = [];
    if ((int2 != -1)) {
        string0 = dbrow_getfield(int2, 1609744, 0);
    };
    if ((int4 <= 0)) {
        return string0;
    };
    return `${string0} (${inttostring((int3 + 1), 10)}/${inttostring(int4, 10)})`;
}