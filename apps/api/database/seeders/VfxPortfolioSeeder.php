<?php

namespace Database\Seeders;

use App\Models\Item;
use Illuminate\Database\Seeder;

class VfxPortfolioSeeder extends Seeder
{
    public function run(): void
    {
        $base = 'https://api.ar-growth.com/storage/Projects/VFX';

        $projects = [
            [
                'item' => [
                    'title' => 'Inta Dubai Frame — CGI & VFX Breakdown',
                    'slug' => 'inta-dubai-frame-vfx',
                    'itemCategory' => 'مؤثرات بصرية',
                    'description' => 'فيديو CGI وVFX إبداعي يوظّف معلم Dubai Frame كشاشة ثلاثية الأبعاد تفاعلية تفتح بواجهة زجاجية لتنطلق منها كرات ثلاثية الأبعاد تحمل أيقونات منصات التواصل الاجتماعي تحت شعار AEION، مع استعراض مراحل العمل من اللقطة الأساسية (Basic) وحتى النتيجة النهائية بعد تلوين الفيديو (Coloring).',
                    'image' => "$base/dubai_frame_thumbnail.jpg",
                    'featured' => false,
                    'status' => true,
                    'timeTook' => null,
                ],
                'vfx' => [
                    'overview' => 'يستعرض الفيديو ثلاث مراحل رئيسية لبناء المشهد البصري: اللقطة الواقعية الأساسية (Basic) لبرواز دبي (Dubai Frame) عند الغروب، ومرحلة تتبّع الحركة وبناء العناصر ثلاثية الأبعاد (Solid & CGI) للباب الزجاجي ولافتة AEION وكرات الأيقونات ودمجها مع المشهد الحقيقي، وأخيراً مرحلة التدرّج اللوني النهائي (Coloring) لتعزيز التباين والإضاءة ومنح الكرات والواجهة مظهراً واقعياً لامعاً ينسجم مع أجواء المدينة.',
                    'result' => 'مشهد CGI نهائي متكامل وعالي التباين يجمع بين التصوير الواقعي لـ Dubai Frame والعناصر ثلاثية الأبعاد المتحركة لرموز منصات التواصل الاجتماعي (Facebook، Instagram، LinkedIn، YouTube، WhatsApp، Telegram، Snapchat، Pinterest، TikTok)، مع عرض واضح لتسلسل الإنتاج البصري.',
                    'galleryVfx' => [
                        "$base/CGI/Inta_Dubai_Frame.mp4",
                    ],
                ],
            ],
            [
                'item' => [
                    'title' => 'Headphones Ad — 3D CGI & VFX Showcase',
                    'slug' => 'headphones-ad-vfx-showcase',
                    'itemCategory' => 'مؤثرات بصرية',
                    'description' => 'عرض 3D CGI وVFX متكامل يبدأ بإعلان ثلاثي الأبعاد لسماعات رأس (Headphones) ويضم ثلاث لقطات بصرية إضافية، مستعرضاً في كل مشهد الانتقال السلس من مرحلة المجسم الخام (Solid/Clay) إلى الرندر النهائي بالإضاءة السينمائية والمحاكاة الواقعية، مع إبراز شعار BREAKINGCAP STUDIO وشعار Blender.',
                    'image' => "$base/CGI/Beats_Headphones_Thumbnail.png",
                    'featured' => false,
                    'status' => true,
                    'timeTook' => null,
                ],
                'vfx' => [
                    'overview' => 'يستعرض الفيديو أربعة مشاهد رئيسية مع مقارنة مباشرة بين مرحلة التصميم ثلاثي الأبعاد الخام والنتيجة النهائية: مشهد السماعات (Headphones) بسقوطها فوق تضاريس صخرية بإضاءة درامية مع شعار BREAKINGCAP STUDIO وشعار Blender، ومشهد عبوة مشروب الطاقة (BREAKINGCAP STUDIO POWER DRINK) المحاطة بقطرات ماء وحلقات نيون متوهجة فوق منصة حجرية، ومشهد المقص العملاق (Jalal Hafed Salon) الذي يرتطم بالرصيف مع محاكاة تكسّر البلاط وتطاير الشظايا، ومشهد لافا كيك (Lava Cake) بخروج كوب ثلاثي الأبعاد من الواجهة وسكب الشوكولاتة السائلة فوق الكعكة.',
                    'result' => 'فيديو استعراضي (Showreel) عالي الجودة يجمع بين تصميم المنتجات ثلاثية الأبعاد، والإضاءة السينمائية، ومحاكاة السوائل وتكسّر الأجسام، مع دمج واقعي للمجسمات في مشاهد خارجية حقيقية.',
                    'galleryVfx' => [
                        "$base/CGI/Headphones_shoot.mp4",
                    ],
                ],
            ],
        ];

        foreach ($projects as $data) {
            $item = Item::updateOrCreate(
                ['slug' => $data['item']['slug']],
                $data['item']
            );

            $item->vfx()->updateOrCreate(
                ['itemId' => $item->id],
                $data['vfx']
            );
        }
    }
}

