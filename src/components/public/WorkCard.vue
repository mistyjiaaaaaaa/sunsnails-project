<template>
  <el-card class="work-card" shadow="never">

    <div class="image-wrapper">
      <img
        :src="work.image"
        :alt="work.title"
        class="work-image"
      >
    </div>

    <div class="work-info">
      <p class="artist">{{ artistName.toUpperCase() }}</p>
      <h3>{{ work.title }}</h3>
      <div class="divider"></div>
      <div class="bottom">
        <div>
          <span class="price"> ¥ {{ work.price }}</span>
        </div>

        <button
          class="booking-btn"
          @click="goBooking"
        >
          BOOK →
        </button>
      </div>
    </div>

  </el-card>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import artistsData from '@/api/mock/artistsData'

const props = defineProps({
  work: {
    type: Object,
    required: true
  }
})

const artistName = computed(() => {
  const artist = artistsData.find(
    item => item.id === props.work.artistId
  )

  return artist ? artist.name : 'Unknown'
})

const router = useRouter()

function goBooking() {
  router.push({
    path: '/booking',
    query: {
      workId: props.work.id
    }
  })
}
</script>

<style scoped>

.work-card{
    border:1px solid var(--color-border);
    border-radius:22px;
    overflow:hidden;
    background:#fff;
    transition:.45s;
    box-shadow:none;
}

.work-card:hover{
    transform:translateY(-10px);
    border-color:var(--color-primary);
    box-shadow:0 30px 70px rgba(0,0,0,.08);

}

/* ---------- 图片 ---------- */

.image-wrapper{
    overflow:hidden;
    background:#f7f5f2;

}

.work-image{
    width:100%;
    height:360px;
    object-fit:cover;
    transition:.6s;

}

.work-card:hover .work-image{
    transform:scale(1.06);
}

/* ---------- 内容 ---------- */

.work-info{
    padding:28px;
}

.artist{
    margin:0;
    color:var(--color-primary);
    font-size:11px;
    letter-spacing:.35em;
    text-transform:uppercase;

}

h3{
    margin:18px 0;
    font-family:
    "Cormorant Garamond","Source Han Serif SC",serif;
    font-size:30px;
    font-weight:500;
    line-height:1.35;
    color:var(--color-text);
}

.divider{
    width:50px;
    height:1px;
    background:var(--color-primary);
    margin-bottom:26px;
}

/* ---------- 底部 ---------- */

.bottom{
    display:flex;
    justify-content:space-between;
    align-items:center;
}

.price{
    font-family:"Cormorant Garamond",serif;
    font-size:28px;
    color:var(--color-primary);
}

.booking-btn{
    background:none;
    border:none;
    cursor:pointer;
    color:var(--color-text);
    font-size:12px;
    letter-spacing:.28em;
    text-transform:uppercase;
    transition:.3s;

}

.booking-btn:hover{
    color:var(--color-primary);
    transform:translateX(8px);
}

/* ---------- Responsive ---------- */

@media(max-width:768px){

.work-image{
height:300px;
}

h3{
font-size:24px;
}

.price{
font-size:24px;
}

.work-info{
padding:22px;
}

}

</style>