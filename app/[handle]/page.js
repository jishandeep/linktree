import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation";

export default async function Page({ params }) {
    const handle = (await params).handle
    const client = await clientPromise;
    const db = client.db("bittree")
    const collection = db.collection("links")

    const item = await collection.findOne({ handle: handle })
    if (!item) {
        return notFound()
    }

    return (
        <div className="min-h-screen flex items-center justify-center py-16 px-4"
            style={{ background: 'linear-gradient(135deg, #c5e222 0%, #1c3a12 100%)' }}>

            <div className="w-full max-w-md">
                {/* Profile Card */}
                <div className="flex flex-col items-center gap-4 mb-8">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl">
                            <img
                                src={item.pic}
                                alt={item.handle}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#c5e222] rounded-full flex items-center justify-center shadow-md">
                            <svg className="w-3.5 h-3.5 text-[#1c3a12]" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </div>
                    </div>
                    <div className="text-center">
                        <h1 className="font-black text-xl text-white">@{item.handle}</h1>
                        {item.desc && (
                            <p className="text-white/80 text-sm mt-1 max-w-xs">{item.desc}</p>
                        )}
                    </div>
                </div>

                {/* Links */}
                <div className="space-y-3">
                    {item.links.map((link, index) => (
                        <Link key={index} href={link.link} target="_blank" rel="noopener noreferrer">
                            <div className="bg-white/95 backdrop-blur-sm hover:bg-white py-4 px-6 rounded-full text-center font-semibold text-[#1c3a12] shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer mb-3">
                                {link.linktext}
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Footer branding */}
                <div className="mt-12 flex justify-center">
                    <Link href="/" className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
                        <svg className='h-4' viewBox="0 0 1176 238" xmlns="http://www.w3.org/2000/svg">
                            <path d="M984.643 79.1509H1042.56L1001.32 40.1226L1024.05 16.9609L1063.28 57.0835V0H1097.37V57.0835L1136.59 16.9609L1159.32 40.1226L1118.08 79.1509H1176V111.431H1117.71L1159.14 151.554L1136.41 174.169L1080.14 117.815L1023.87 174.169L1001.14 151.554L1042.56 111.431H984.277V79.1509H984.643ZM1063.46 157.572H1097.55V234.17H1063.46V157.572Z" fill="white" />
                        </svg>
                        <span className="text-white text-xs font-medium">Linktree</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}