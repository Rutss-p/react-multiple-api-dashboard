import { useState } from "react";
import Parent from "./Parent";

function GrandParent() {
    const data = "Guest List Data"
    return (
        <Parent data={data}
        />
    )
}
export default GrandParent;