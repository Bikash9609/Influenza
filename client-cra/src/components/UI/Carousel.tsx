import React from 'react';

import { Box, styled } from '@mui/material';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

type ImageSlide = {
  id: string | number;
  src: string;
};

interface Props extends SwiperProps {
  images: ImageSlide[];
}

export function Carousel({ images, ...rest }: Props) {
  return (
    <RootBox>
      <Swiper
        spaceBetween={50}
        slidesPerView={3}
        pagination
        {...rest}
        modules={[Pagination, Navigation]}
      >
        {images.map((item) => (
          <SwiperSlide key={item.id}>
            <Box>
              <ImageStyled src={item.src} alt={`slider-${item}`} />
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </RootBox>
  );
}

const RootBox = styled(Box)`
  & .swiper-pagination-fraction,
  .swiper-pagination-custom,
  .swiper-horizontal > .swiper-pagination-bullets,
  .swiper-pagination-bullets.swiper-pagination-horizontal {
    bottom: var(--swiper-pagination-bottom, 1.6rem);

    span {
      background-color: #fff;
    }
  }

  & .swiper-button-prev,
  .swiper-button-next {
    transition: all 0.27s linear;
    color: #fff;
    display: none;
  }

  &:hover {
    & .swiper-button-prev,
    .swiper-button-next {
      display: block;
    }
  }
`;

const ImageStyled = styled('img')(({ theme }) => ({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
}));
