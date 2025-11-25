import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const WhatWeDoATabs = () => {
    const tabItems = [
  { value: "products", label: "Products", content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Error facilis ducimus vel enim ex laborum iste corrupti quibusdam, veritatis dolorum, porro officiis facere, unde consequatur consequuntur nulla! Laborum quidem consequuntur cumque, expedita nemo voluptatum a totam ullam veritatis iusto nisi quae nihil debitis doloremque ipsam odio! Laudantium quis nihil fugiat earum doloremque dicta obcaecati quisquam? Eius quibusdam officiis sunt est ipsa nam facere unde cumque aliquam nesciunt quae, velit animi. Aliquam maxime vitae pariatur incidunt odio qui cum magnam numquam ipsam! Natus provident ipsum, saepe adipisci harum similique dolores sint! At deleniti distinctio voluptas quibusdam itaque vitae perspiciatis vero? Cum in dicta voluptas aspernatur repellat a est exercitationem iure quasi accusamus sed commodi ut debitis, necessitatibus amet quos illo nihil corporis deserunt quisquam veritatis error sint. Excepturi facere veniam eveniet sapiente fuga laborum a fugiat quaerat? Natus suscipit autem ipsum distinctio beatae veritatis, magnam molestias consequatur, doloremque odit cumque maxime est ipsam mollitia repudiandae pariatur fuga eum ut, quae saepe quo! Consequatur illo eius odit quis. Ipsum blanditiis a ipsam ipsa nesciunt sed? Ex hic aut dolorem quis nulla, tempora fugit, rem blanditiis mollitia dolor voluptate obcaecati labore nemo itaque doloribus quasi aperiam inventore corporis ad vero explicabo illo quisquam." },
  { value: "custom-services", label: "Custom Services", content: "Continue building on your established foundation with ongoing brand strategy, social optimization, website updates, content planning, and performance tracking." },
  { value: "services", label: "Services", content: "Continue building on your established foundation with ongoing brand strategy, social optimization, website updates, content planning, and performance tracking." },
]

  return (
    <div>
 <Tabs defaultValue="products" className="w-full gap-0">
      <TabsList className="w-full max-w-[95%] mx-auto h-auto bg-white flex flex-wrap justify-center rounded-lg p-1 rounded-bl-none rounded-br-none">
        {tabItems.map((tab, index) => (
            <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="rounded text-xl py-2 px-6 
                        data-[state=active]:bg-theme data-[state=active]:text-white
                        bg-white text-black transition-all cursor-pointer">
            {tab.label}
            </TabsTrigger>
        ))}
      </TabsList>

      {tabItems.map((tab) => (
        <TabsContent
          key={tab.value}
          value={tab.value}
          className="bg-white p-6 min-h-40 rounded text-black text-lg"
        >
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>

    </div>
  )
}

export default WhatWeDoATabs