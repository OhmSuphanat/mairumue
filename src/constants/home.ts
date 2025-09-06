
interface insuranceProcess {
    step: string;
    title: string;
}

export const insuranceProcesses: insuranceProcess[] = [
    {
        step: "01",
        title: "กดไปที่เช็คราคา",
    },
    {
        step: "02",
        title: "กรอกข้อมูล",
    },
    {
        step: "03",
        title: "กดปุ่มเช็คราคา",
    },
    {
        step: "04",
        title: "กดทำรายการ",
    },
    {
        step: "05",
        title: "กรอกข้อมูลที่จำเป็น",
    },
    {
        step: "06",
        title: "ยืนยันการทำรายการ",
    }
]

interface ServiceBenefit {
    highlight: string;
    context: string;
}

export const serviceBenefits: ServiceBenefit[] = [
    {
        highlight: "99%",
        context: "สถิติความพึงพอใจของลูกค้า",
    },
    {
        highlight: "20,000",
        context: "จำนวนลูกค้าที่ใช้งานอยู่",
    },
    {
        highlight: "10+",
        context: "จำนวนทีมงานให้บริการ",
    },
    {
        highlight: "<5 นาที",
        context: "ระยะเวลาการตอบสนอง",
    }
]

