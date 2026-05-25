function calculateShippingFee(serviceType, weight) {
    let baseFee = 0;
    let surcharge = 0;
    // Tính phí dịch vụ ServiceType
        switch (serviceType)  {
        case "STANDARD":
            baseFee = 20000;
            break;
        case "EXPRESS":
            baseFee = 50000;
            break;
        case "SAME_DAY":
            baseFee = 80000;
            break;
        default:
            return "Lỗi loại dịch vụ không hợp lệ"
        }
    // Tính phí thu cân nặng
    
    if (weight < 5) {
        surcharge = 0;
    } else if (weight <= 20) {
        surcharge = 10000;
    } else {
        surcharge = 50000;
    }

    return baseFee + surcharge;
}
// Kiểm tra
console.log("Cước giao chuẩn 3kg:", calculateShippingFee("STANDARD", 3)); 
// 20000

console.log("Cước giao nhanh 10kg:", calculateShippingFee("EXPRESS", 10)); 
// 50000

console.log("Cước giao hỏa tốc 25kg:", calculateShippingFee("SAME_DAY", 25)); 
// 130000