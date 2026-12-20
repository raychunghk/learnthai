import { Text } from "@mantine/core";
import Image from "next/image";
// Import SVGs
//import maiekSvg from "/public/maiek.svg";
//import maaijatdtawaaSvg from "/public/maaijatdtawaa.svg";
export default function ToneRulesDrawerContent() {
    return (
        <>
            <Text size="sm" c="gray.7" mb="sm" className="text-left">
                A syllable is <strong>live</strong> if it ends with a vowel or a
                sonorant consonant (ม, น, ง, ว, ย). It is <strong>dead</strong> if it
                ends with a stop consonant (ก, ด, บ) or has a short vowel with no
                ending.
            </Text>
            <ul className="list-inside list-disc space-y-1 text-left text-sm text-gray-700">
                <li>
                    Mid-class: live = mid, dead (short vowel) = low, dead (long vowel) =
                    mid.
                </li>
                <li>
                    Low-class: live = mid, dead (short) = high, dead (long) = falling.
                </li>
                <li>High-class: live = rising, dead = low.</li>
            </ul>
            {/* Tone Rules Table */}
            <div className="mt-4 overflow-x-auto">
                <table className="w-full border border-gray-300 text-sm text-gray-700">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="table-cell">Class</th>
                            <th className="table-cell">
                                Short vowel or dead end + short vowel
                            </th>
                            <th className="table-cell">Dead end + long vowel or |</th>
                            <th className="table-cell">Long vowel or live end</th>
                            <th className="table-cell">
                                Mai Tho (
                                <Image src={"../maithor.svg"} width={12} alt="1" height={12} />)
                            </th>
                            <th className="table-cell">
                                Mai Chattawa (
                                <Image
                                    src={"../maijatdtawaa.svg"}
                                    alt="Mai Chattawa"
                                    width={12}
                                    height={12}
                                    className="inline-block"
                                />
                                )
                            </th>
                            <th className="table-cell">
                                Mai Tri (
                                <Image
                                    src={"../maidree.svg"}
                                    alt="Mai Tri"
                                    width={12}
                                    height={12}
                                    className="inline-block"
                                />
                                )
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="table-cell font-semibold text-blue-600">High</td>
                            <td className="table-cell text-center text-blue-600">\</td>
                            <td className="table-cell text-center text-blue-600">\</td>
                            <td className="table-cell text-center text-blue-600">v</td>
                            <td className="table-cell text-center text-blue-600">^</td>
                            <td className="table-cell text-center text-blue-600"></td>
                            <td className="table-cell text-center text-blue-600"></td>
                        </tr>
                        <tr>
                            <td className="table-cell font-semibold text-green-600">
                                Middle
                            </td>
                            <td className="table-cell text-center text-green-600">\</td>
                            <td className="table-cell text-center text-green-600">\</td>
                            <td className="table-cell text-center text-green-600">–</td>
                            <td className="table-cell text-center text-green-600">^</td>
                            <td className="table-cell text-center text-green-600">/</td>
                            <td className="table-cell text-center text-blue-600">v</td>
                        </tr>
                        <tr>
                            <td className="table-cell font-semibold text-orange-600">Low</td>
                            <td className="table-cell text-center text-orange-600">/</td>
                            <td className="table-cell text-center text-orange-600">^</td>
                            <td className="table-cell text-center text-orange-600">–</td>
                            <td className="table-cell text-center text-orange-600">/</td>
                            <td className="table-cell text-center text-orange-600"></td>
                            <td className="table-cell text-center text-orange-600"></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    );
}
