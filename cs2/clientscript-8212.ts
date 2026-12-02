//
function script8212(int0: number, int1: number, int2: number, int3: number): void {
    script8808();
    var string0 = "";
    if ((varclient_8581 > 0)) {
        script21547();
        if (((int2 != -1) && (int3 != -1))) {
            string0 = script8204(int2, int3);
            script1296(`Action Unbound: ${string0}`);
        };
        return;
    };
    if (((int0 != -1) && (int1 != -1))) {
        script8206(int0, int1, 6);
    };
    if (((int2 != -1) && (int3 != -1))) {
        script8206(int2, int3, 4);
        script8210(`Action Unbound- ${script8204(int2, int3)}`, int2, int3);
    };
    return;
}